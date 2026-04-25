const clientBuilder = require('./config');

let clientArray = []

const accounts = [
	{
		login: process.env.STEM_LOGIN_1,
		password: process.env.STEM_PASS_1,
		sharedSecret: process.env.STEM_SECRET_1,
		games: [381210]
	},
	{
		login: process.env.STEM_LOGIN_2,
		password: process.env.STEM_PASS_2,
		sharedSecret: process.env.STEM_SECRET_2,
		games: [570, 548430, 4000, 602960, 230410, 739630, 374320, 563560, 359320, 275850]
	}
];

console.log('Bot number: ' + accounts.length);

for (let config of accounts) {
	let client = clientBuilder.execute(config);
	client.doLogin();
	clientArray.push(client);
}
console.log('Running ' + configsArray.length + ' bots.');
