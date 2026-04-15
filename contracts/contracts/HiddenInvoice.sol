// SPDX-License-Identifier: BSD-3-Clause-Clear
pragma solidity ^0.8.24;

import { FHE, euint64, externalEuint64 } from "@fhevm/solidity/lib/FHE.sol";
import { ZamaEthereumConfig } from "@fhevm/solidity/config/ZamaConfig.sol";

contract HiddenInvoice is ZamaEthereumConfig {
    struct Invoice {
        address issuer;
        address recipient;
        string memo;
        uint64 dueDate;
        euint64 amount;
        bool paid;
    }

    uint256 private _nextInvoiceId = 1;
    mapping(uint256 => Invoice) private _invoices;

    event InvoiceCreated(
        uint256 indexed invoiceId,
        address indexed issuer,
        address indexed recipient,
        string memo,
        uint64 dueDate
    );

    event InvoicePaid(uint256 indexed invoiceId, address indexed markedBy);

    error InvalidRecipient();
    error Unauthorized();

    function createInvoice(
        address recipient,
        string calldata memo,
        uint64 dueDate,
        externalEuint64 encryptedAmount,
        bytes calldata inputProof
    ) external returns (uint256 invoiceId) {
        if (recipient == address(0)) revert InvalidRecipient();

        invoiceId = _nextInvoiceId++;
        Invoice storage invoice = _invoices[invoiceId];
        invoice.issuer = msg.sender;
        invoice.recipient = recipient;
        invoice.memo = memo;
        invoice.dueDate = dueDate;
        invoice.amount = FHE.fromExternal(encryptedAmount, inputProof);
        invoice.paid = false;

        FHE.allowThis(invoice.amount);
        FHE.allow(invoice.amount, msg.sender);
        FHE.allow(invoice.amount, recipient);

        emit InvoiceCreated(invoiceId, msg.sender, recipient, memo, dueDate);
    }

    function invoiceMeta(uint256 invoiceId)
        external
        view
        returns (address issuer, address recipient, string memory memo, uint64 dueDate, bool paid)
    {
        Invoice storage invoice = _invoices[invoiceId];
        return (invoice.issuer, invoice.recipient, invoice.memo, invoice.dueDate, invoice.paid);
    }

    function invoiceAmount(uint256 invoiceId) external view returns (euint64) {
        return _invoices[invoiceId].amount;
    }

    function markPaid(uint256 invoiceId) external {
        Invoice storage invoice = _invoices[invoiceId];
        if (msg.sender != invoice.issuer && msg.sender != invoice.recipient) revert Unauthorized();
        invoice.paid = true;
        emit InvoicePaid(invoiceId, msg.sender);
    }
}
