export const copy = {
 title:'BTCPay Server | Accept bitcoin with 0% processing fees',
 intro:'BTCPay Server is a free, open-source Bitcoin payment processor. Accept payments online or in person, directly to your wallet.',
 nav:[['Online','/#online'],['In person','/#in-person'],['Developers','/developers/'],['About','/about/']],
 footer:[
  ['Merchants',[['Online','/#online'],['In person','/#in-person'],['Case studies','https://blog.btcpayserver.org/category/case-studies/'],['Hosting guide','https://docs.btcpayserver.org/Deployment/ThirdPartyHosting/']]],
  ['Developers',[['Greenfield API','/developers/#api'],['Build a plugin','/developers/#build'],['Plugin directory','https://plugin-builder.btcpayserver.org/public/plugins'],['Documentation','https://docs.btcpayserver.org/']]],
  ['Community',[['About','/about/'],['Ambassadors','/#ambassadors'],['Chat','https://chat.btcpayserver.org/'],['Blog','https://blog.btcpayserver.org/']]],
  ['Project',[['GitHub','https://github.com/btcpayserver'],['Foundation','https://foundation.btcpayserver.org/'],['Contribute','https://docs.btcpayserver.org/Contribute/'],['Security','https://github.com/btcpayserver/btcpayserver/security/advisories/new']]],
 ] as const,
}
export const guides='https://docs.btcpayserver.org/'
export const template='https://github.com/btcpayserver/btcpayserver-plugin-template'
export const plugins='https://plugin-builder.btcpayserver.org/public/plugins'
export const blog='https://blog.btcpayserver.org/case-study-'
export const videos={ prague:'PJSVJkOHTR0', build:'dW9eSgA_dUg', documentary:'Z78ZbPcsc3g', ambassadors:'9n81qnzlPf8' }
export const hosts=[
 {name:'EXITPay',flag:'🌐',country:'Global',price:'Free',info:'Free BTCPay Server hosting for stores, supported by user donations.',signup:'https://exitpay.org/'},
 {name:'David Coen',flag:'🇮🇹',country:'Italy',price:'Free',info:'Free BTCPay Server hosting for stores, supported by Lightning routing.',signup:'https://btcpay.davidcoen.it/'},
 {name:'Gianlock',flag:'🌐',country:'Global',price:'Free',info:'Free BTCPay Server hosting helping local businesses accept bitcoin.',signup:'https://btcpay.gianlock.xyz/'},
 {name:'ONG Bitcoin Chile',flag:'🇨🇱',country:'Chile',price:'Free',info:'Non-custodial, zero-fee BTCPay hosting with Spanish documentation and support.',signup:'https://achicrip.org/servicios/transbit/'},
 {name:'Bitcoin Kenya',flag:'🇰🇪',country:'Kenya',price:'Free',info:'Community BTCPay Server host helping Kenyan businesses accept bitcoin.',signup:'https://bitcoin.co.ke/'},
 {name:'withBitcoin.org',flag:'🌐',country:'Global',price:'Paid',info:'Low-cost BTCPay Server hosting with a free trial, plugins enabled and no hot wallets.',signup:'https://withbitcoin.org/'},
 {name:'Lightning Checkout',flag:'🇳🇱',country:'Netherlands',price:'Paid',info:'Hosted BTCPay Server making it easy for businesses to accept bitcoin.',signup:'https://lightningcheckout.tech/'},
 {name:'BTCPay Latin America',flag:'🇲🇽',country:'Mexico',price:'Paid',info:'Affordable BTCPay Server hosting for Latin American businesses with Spanish support.',signup:'https://btcpay.lat/'},
 {name:'Privacy Auditor',flag:'🇮🇸',country:'Iceland',price:'Paid',info:'Privacy-first BTCPay Server hosting on encrypted servers in Iceland.',signup:'https://www.privacyauditor.institute/btcpayserver-hosting/'},
 {name:'VoltageBTC',flag:'🇺🇸',country:'United States',price:'Paid',info:'Hosted BTCPay Server for businesses accepting Bitcoin payments.',signup:'https://www.voltagebtc.net/'}
] satisfies Host[]
export type Host={name:string;flag:string;country:string;price:'Free'|'Paid';info:string;signup?:string}
export const sponsors=[
 ['Spiral','spiral','spiral.xyz'],['OpenSats','opensats','opensats.org'],['Tether','tether','tether.to'],['Human Rights Foundation','hrf','hrf.org'],['LunaNode','lunanode','www.lunanode.com'],['Wallet of Satoshi','walletofsatoshi','walletofsatoshi.com'],['Coincards','coincards','coincards.com'],['IVPN','ivpn','ivpn.net'],['Unbank','unbank','www.unbank.com']
]
export const platforms=[
 ['WooCommerce','woo','https://wordpress.org/plugins/btcpay-greenfield-for-woocommerce/'],
 ['Shopify','shopify','ShopifyV2/'],['Magento','mag','Magento/'],['PrestaShop','presta','PrestaShop/'],['OpenCart','opencart','https://www.opencart.com/index.php?route=marketplace/extension/info&extension_id=44269'],['Odoo','odoo','Odoo/'],
 ['Wix','wix','Wix/'],['BigCommerce','bigcommerce','BigCommerce/'],['Ecwid','ecwid','Ecwid/'],['Ghost','ghost','Ghost/'],['Drupal','drupal','Drupal/'],['Easy Digital Downloads','edd','EasyDigitalDownloads/'],['Pretix','pretix','Pretix/'],['Invoice Ninja','invoiceninja','InvoiceNinja/'],['XenForo','xenforo','Xenforo/'],['Smartstore','smartstore','Smartstore/'],['Phoca Cart','phocacart','PhocaCart/'],['EasyWebshop','easywebshop','EasyWebshop/'],
 ['Joomla','joomla','https://extensions.joomla.org/extension/vm-payment-btcpay-for-virtuemart/'],['WHMCS','whmcs','https://marketplace.whmcs.com/product/7348-accept-bitcoin-payments-with-ease-and-no-fees-btcpay-server-for-whmcs'],['nopCommerce','nopcommerce','https://www.nopcommerce.com/en/btcpay-server-accept-bitcoin-payments'],['GrandNode','grandnode','https://grandnode.com/btcpay-server-accept-bitcoin-payments'],['Zapier','zapier','https://zapier.com/apps/btcpay-server/integrations']
]
export const stories=[
 ['Namecheap','$73 million','in bitcoin revenue','namecheap','namecheap'],
 ['Unbank','$40 million','in six months across Bitcoin ATMs','unbank','unbank'],
 ['Bitcoin Atlantis','8,750 payments','in three days on the island of Madeira','bitcoin-atlantis','atlantis'],
 ['Bitcoin Jungle','200+ stores','accepting bitcoin in Costa Rica','bitcoin-jungle-cr','jungle'],
] as const
