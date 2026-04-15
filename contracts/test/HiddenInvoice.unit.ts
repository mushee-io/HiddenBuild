import { expect } from "chai";
import { ethers } from "hardhat";
import hre from "hardhat";

describe("HiddenInvoice", function () {
  async function deployFixture() {
    const [owner, recipient, stranger] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("HiddenInvoice");
    const contract = await factory.deploy();
    await contract.waitForDeployment();
    const address = await contract.getAddress();

    return { contract, address, owner, recipient, stranger };
  }

  before(async function () {
    if (!hre.fhevm.isMock) {
      throw new Error("This test suite expects the local FHE mock environment.");
    }
  });

  it("creates an invoice and stores clear metadata", async function () {
    const { contract, address, owner, recipient } = await deployFixture();
    const encryptedAmount = await hre.fhevm
      .createEncryptedInput(address, owner.address)
      .add64(4250)
      .encrypt();

    await contract
      .connect(owner)
      .createInvoice(recipient.address, "Confidential retainer", 1893456000, encryptedAmount.handles[0], encryptedAmount.inputProof);

    const meta = await contract.invoiceMeta(1);
    expect(meta.issuer).to.equal(owner.address);
    expect(meta.recipient).to.equal(recipient.address);
    expect(meta.memo).to.equal("Confidential retainer");
    expect(meta.paid).to.equal(false);
  });

  it("returns a non-zero ciphertext handle after invoice creation", async function () {
    const { contract, address, owner, recipient } = await deployFixture();
    const encryptedAmount = await hre.fhevm
      .createEncryptedInput(address, owner.address)
      .add64(100)
      .encrypt();

    await contract
      .connect(owner)
      .createInvoice(recipient.address, "Test", 1893456000, encryptedAmount.handles[0], encryptedAmount.inputProof);

    const handle = await contract.invoiceAmount(1);
    expect(handle).to.not.equal(ethers.ZeroHash);
  });

  it("allows issuer to mark an invoice as paid", async function () {
    const { contract, address, owner, recipient } = await deployFixture();
    const encryptedAmount = await hre.fhevm
      .createEncryptedInput(address, owner.address)
      .add64(250)
      .encrypt();

    await contract
      .connect(owner)
      .createInvoice(recipient.address, "Settlement", 1893456000, encryptedAmount.handles[0], encryptedAmount.inputProof);

    await contract.connect(owner).markPaid(1);
    const meta = await contract.invoiceMeta(1);
    expect(meta.paid).to.equal(true);
  });

  it("rejects unrelated wallets from marking an invoice as paid", async function () {
    const { contract, address, owner, recipient, stranger } = await deployFixture();
    const encryptedAmount = await hre.fhevm
      .createEncryptedInput(address, owner.address)
      .add64(250)
      .encrypt();

    await contract
      .connect(owner)
      .createInvoice(recipient.address, "Settlement", 1893456000, encryptedAmount.handles[0], encryptedAmount.inputProof);

    await expect(contract.connect(stranger).markPaid(1)).to.be.revertedWithCustomError(contract, "Unauthorized");
  });
});
