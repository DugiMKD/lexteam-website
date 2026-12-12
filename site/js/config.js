/* LexTeam site configuration.

   CONTACT FORM
   provider: "web3forms" (current, since the move to Cloudflare) Web3Forms emails each message to info@lexteam.mk.
             "netlify"   Netlify Forms. Messages appear in the Netlify dashboard (Forms > contact)
                          and are emailed to the addresses set under Forms > Form notifications.
             "web3forms" set accessKey from https://web3forms.com if the site is hosted elsewhere.
             "mailto"    opens the visitor's email app (fallback, no service needed).
*/
window.LEX_CONFIG = {
  form: {
    provider: "web3forms",
    web3formsKey: "66bd87fe-768f-42d4-9828-e0ebb0888762",
    fallbackEmail: "info@lexteam.mk"
  }
};
