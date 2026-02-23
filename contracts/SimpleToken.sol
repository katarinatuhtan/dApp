// // SPDX-License-Identifier: MIT
pragma solidity ^0.7.0;

contract SimpleToken {

    // Podaci o tokenu
    string public name;
    string public symbol;
    uint8 public decimals = 18;

    uint256 public totalSupply;
    address public owner;

    // Stanja adresa
    mapping(address => uint256) private balances;

    // Događaji
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Mint(address indexed to, uint256 value);
    event Burn(address indexed from, uint256 value);

    // Samo vlasnik
    modifier onlyOwner() {
        require(msg.sender == owner, "Samo vlasnik moze pozvati funkciju");
        _;
    }

    // Konstruktor
    constructor(
        string memory _name,
        string memory _symbol,
        uint256 _initialSupply
    ) {
        name = _name;
        symbol = _symbol;
        owner = msg.sender;

        totalSupply = _initialSupply * (10 ** uint256(decimals));
        balances[owner] = totalSupply;
    }

    // Provjera stanja
    function balanceOf(address account) public view returns (uint256) {
        return balances[account];
    }

    // Prijenos tokena
    function transfer(address to, uint256 amount) public returns (bool) {
        require(to != address(0), "Neispravna adresa");
        require(balances[msg.sender] >= amount, "Nedovoljno tokena");

        balances[msg.sender] -= amount;
        balances[to] += amount;

        emit Transfer(msg.sender, to, amount);
        return true;
    }
    

    // Povecanje ponude (mint)
    function mint(address to, uint256 amount) public onlyOwner {
        require(to != address(0), "Neispravna adresa");

        totalSupply += amount;
        balances[to] += amount;

        emit Mint(to, amount);
    }

    // Smanjenje ponude (burn)
    function burn(uint256 amount) public onlyOwner {
        require(balances[owner] >= amount, "Nedovoljno tokena");

        balances[owner] -= amount;
        totalSupply -= amount;

        emit Burn(owner, amount);
    }
}

