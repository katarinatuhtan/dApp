const SimpleToken = artifacts.require("SimpleToken");

contract("SimpleToken", accounts => {
  const [owner, user1, user2] = accounts;
  let token;

  before(async () => {
    token = await SimpleToken.deployed();
  });

  it("Trebao bi imati ispravno ime i simbol", async () => {
    const name = await token.name();
    const symbol = await token.symbol();

    assert.equal(name, "MyToken");
    assert.equal(symbol, "MTK");
  });

  it("Stanje vlasnika nakon deploya", async () => {
    const balance = await token.balanceOf(owner);
    const totalSupply = await token.totalSupply();

    assert.equal(balance.toString(), totalSupply.toString());
  });

  it("Mint funkcija (povećanje ponude)", async () => {
    const supplyBefore = await token.totalSupply();
    await token.mint(owner, 100);
    const supplyAfter = await token.totalSupply();

    assert.equal(
      supplyAfter.toString(),
      (BigInt(supplyBefore.toString()) + 100n).toString()
    );
  });

  it("Burn funkcija (smanjenje ponude)", async () => {
    const supplyBefore = await token.totalSupply();
    await token.burn(50);
    const supplyAfter = await token.totalSupply();

    assert.equal(
      supplyAfter.toString(),
      (BigInt(supplyBefore.toString()) - 50n).toString()
    );
  });

  it("Prijenos tokena s vlasnika na drugu adresu", async () => {
    const amount = 200;

    const balanceOwnerBefore = await token.balanceOf(owner);
    const balanceUser1Before = await token.balanceOf(user1);

    await token.transfer(user1, amount, { from: owner });

    const balanceOwnerAfter = await token.balanceOf(owner);
    const balanceUser1After = await token.balanceOf(user1);

    assert.equal(
      balanceOwnerAfter.toString(),
      (BigInt(balanceOwnerBefore.toString()) - BigInt(amount)).toString()
    );
    assert.equal(
      balanceUser1After.toString(),
      (BigInt(balanceUser1Before.toString()) + BigInt(amount)).toString()
    );
  });

  it("Provjera stanja prije i nakon transfera između korisnika", async () => {
    const amount = 50;

    const balanceUser1Before = await token.balanceOf(user1);
    const balanceUser2Before = await token.balanceOf(user2);

    await token.transfer(user2, amount, { from: user1 });

    const balanceUser1After = await token.balanceOf(user1);
    const balanceUser2After = await token.balanceOf(user2);

    assert.equal(
      balanceUser1After.toString(),
      (BigInt(balanceUser1Before.toString()) - BigInt(amount)).toString()
    );
    assert.equal(
      balanceUser2After.toString(),
      (BigInt(balanceUser2Before.toString()) + BigInt(amount)).toString()
    );
  });

});
