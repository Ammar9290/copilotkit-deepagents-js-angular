import { exportA2UICatalog } from "@copilotkit/react-native/generative-ui";

const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
console.log(JSON.stringify(catalog, null, 2));
