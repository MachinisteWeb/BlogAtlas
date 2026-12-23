var Hashes = require("jshashes"),
	SHA1 = new Hashes.SHA1(),
	password = process.argv[2];

if (!password) {
	console.log("Usage : node sha1-generator.js \"votre mot de passe\"");
	process.exit(1);
}

console.log(SHA1.hex(password));
