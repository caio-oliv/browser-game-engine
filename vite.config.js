const path = require('path');
const fs = require('fs');

// Replaces webpack-glsl-loader: exposes .glsl files as default-exported strings
const glsl = () => ({
	name: 'glsl-raw',
	transform(_code, id) {
		const file = id.split('?')[0];
		if (!file.endsWith('.glsl')) return null;
		return {
			code: `export default ${JSON.stringify(fs.readFileSync(file, 'utf8'))};`,
			map: null
		};
	}
});

module.exports = {
	root: 'sandbox',
	plugins: [glsl()],
	resolve: {
		alias: [{ find: /^@engine\/(.*)$/, replacement: path.resolve(__dirname, 'src') + '/$1' }]
	},
	server: {
		host: '0.0.0.0',
		port: 9000
	},
	build: {
		outDir: '../.temp/sandbox',
		emptyOutDir: true
	}
};
