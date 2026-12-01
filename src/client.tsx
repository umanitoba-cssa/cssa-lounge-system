import {
    PluginUIMountPoint,
    type FrontendPlugin,
} from "@tessellatepos/plugin-sdk";
import Login from "./components/login";
import TabPage from "./components/tab-view";
import Management from "./components/management";

/**
 * Client entry. The frontend's PluginLoader import()s the built bundle
 * (dist/client.js) and calls this once with a FrontendPlugin. Each
 * `register("ui", …)` places a component at one of the host's mount points.
 * Every component receives `{ context }`: the cart, order, settings,
 * navigate, and this plugin's scoped API client.
 */
export default function register(plugin: FrontendPlugin) {
    console.log("tab plugin register called");
    plugin.register("ui", {
        mount: PluginUIMountPoint.CART_SIDEBAR,
        component: Login,
    });
    plugin.register("ui", {
        mount: PluginUIMountPoint.PAGE,
        component: TabPage,
    });
    plugin.register("ui", {
        mount: PluginUIMountPoint.SETTINGS_TAB,
        component: Management,
    });
}
