'use strict';
const fs = require('fs');
const upath = require('upath');
const sh = require('shelljs');

module.exports = function renderAssets() {
    const assetsSourcePath = upath.resolve(upath.dirname(__filename), '../src/assets');
    const productsSourcePath = upath.resolve(upath.dirname(__filename), '../src/products');
    const productPdfsSourcePath = upath.resolve(upath.dirname(__filename), '../src/product_pdfs');
    const destPath = upath.resolve(upath.dirname(__filename), '../dist/.');

    sh.cp('-R', assetsSourcePath, destPath);

    if (fs.existsSync(productsSourcePath)) {
        sh.cp('-R', productsSourcePath, destPath);
    }

    if (fs.existsSync(productPdfsSourcePath)) {
        sh.cp('-R', productPdfsSourcePath, destPath);
    }

    const companyCatalogPath = upath.resolve(upath.dirname(__filename), '../src/创鸿信画册.pdf');
    if (fs.existsSync(companyCatalogPath)) {
        sh.cp(companyCatalogPath, upath.join(destPath, 'product_pdfs/创鸿信画册.pdf'));
    }
};
