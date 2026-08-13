//#region lib/types/index.js
/**
* dsh-archived-sessions node half. Pure UI plugin: the empty apply exists so
* the plugin appears in the host cordis config tree / Loader; the browser
* half ships via exports["./client"], discovered through the package.json
* dsh.client declaration.
* @module dsh-archived-sessions
*/
/** Host plugin body — no host-side behavior for this surface plugin. */
function apply() {}
//#endregion
export { apply };
