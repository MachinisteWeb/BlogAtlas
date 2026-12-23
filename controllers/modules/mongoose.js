/* jslint node: true */
var website = {};

(function (publics) {
	"use strict";

	publics.initialisation = function (mongoose, address, callback) {
		mongoose.set('strictQuery', true);
		mongoose.connect(address).then(function () {
			callback(mongoose);
		}, function () {
			console.log("La base '" + address + "' n'est pas accessible.");
			process.kill(process.pid);
		});

		mongoose.connection.on('error', function (error) {
			console.log('Erreur pour la connexion par défaut à Mongoose : ' + error);
		});

		mongoose.connection.on('disconnected', function () {
			console.log('Déconnexion de Mongoose.');
		});

		process.on('SIGINT', function () {
			mongoose.connection.close().then(function () {
				console.log('Déconnexion de Mongoose en raison de l\'arrêt de l\'app.');
				process.exit(0);
			});
		});
	};

}(website));

exports.initialisation = website.initialisation;
