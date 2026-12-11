// ESLint només per caçar defectes (funcions duplicades, variables no
// declarades, codi mort), no per imposar estil. L'executa tests.yml.
export default [
  {
    ignores: ["assets/lib/**", "assets/js/banc.js", "assets/js/mapa.js", "_uploads/**", "tools/repas/**", "node_modules/**"]
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        window: "readonly", document: "readonly", localStorage: "readonly", history: "readonly",
        location: "readonly", getComputedStyle: "readonly", performance: "readonly",
        atob: "readonly", btoa: "readonly",
        setTimeout: "readonly", clearTimeout: "readonly", Event: "readonly",
        TextEncoder: "readonly", TextDecoder: "readonly",
        module: "writable", global: "readonly", require: "readonly", process: "readonly",
        __dirname: "readonly", console: "readonly", Buffer: "readonly"
      }
    },
    rules: {
      "no-redeclare": "error",
      "no-undef": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-unused-vars": ["error", { args: "none", caughtErrors: "none" }]
    }
  }
];
