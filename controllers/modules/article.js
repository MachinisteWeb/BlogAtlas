/* jslint node: true */
module.exports = function oneArticle(Article, urn, callback) {
	Article
	.findOne({ urn: urn })
	.populate('categories')
	.exec()
	.then(function (result) {
		callback(result);
	}, function (error) {
		throw error;
	});
};
