// @ts-check
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    // 🔹 Platform landing
    'index',

    // 🔹 Integrations overview (platform-level)
    'integrations',
	//'api-reference',

    // ============================
    // Web Checkout 2.1
    // ============================
    
    //'Ecom-Plugins',
    {
      type: 'category',
      label: 'SADAD Web Checkout 2.1',
      link: {
        type: 'doc',
        id: 'web-checkout_2.1/index',
      },
      collapsed: true,
      items: [
        'web-checkout_2.1/quick-start',
        'web-checkout_2.1/prerequisites',
        'web-checkout_2.1/account-setup',
        'web-checkout_2.1/environments',
        'web-checkout_2.1/flow',
        'web-checkout_2.1/request-parameters',
        'web-checkout_2.1/signature-generation',
        'web-checkout_2.1/payment-form',
        'web-checkout_2.1/customer-redirection',
        'web-checkout_2.1/callback-response',
        'web-checkout_2.1/callback-verification',
        'web-checkout_2.1/webhook',
        'web-checkout_2.1/status-handling',
        'web-checkout_2.1/error-codes',
        'web-checkout_2.1/best-practices',
        'web-checkout_2.1/support',
		
      ],
    },
    {
      type: 'category',
      label: 'API',
      link: {
        type: 'doc',
        id: 'API/Authentication',
        
      },
      collapsed: true,
      items: [
        'API/Authentication',
        'API/Get-Single-Transaction',
        'API/List-Transactions',
        'API/Refund-Transaction',
        'API/Withdrawal-Send', 
        'API/Create-Invoice',
        'API/List-Invoices',     
        'API/Share-Invoice',
        'API/Update-Invoice',  

        
        ],
    },

    


    // ============================
    // SADAD Invoices
    // ============================
    //{
      //type: 'category',
     // label: 'SADAD Invoices',
      //link: {
       // type: 'doc',
       // id: 'invoices/index',
      //},
      //collapsed: true,
      //items: [
       // 'invoices/authentication',
        //'invoices/create-invoice',
		
        // next files we’ll add:
        // 'invoices/create-invoice',
        // 'invoices/invoice-flow',
        // 'invoices/webhook',
        // 'invoices/status-handling',
        // 'invoices/best-practices',
      //],
    //},

    // 🔹 General
    'Ecom-Plugins',
    
    'faq',
  ],
};

export default sidebars;
