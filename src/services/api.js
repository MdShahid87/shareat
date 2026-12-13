/**
 * Keeps the legacy API import path compatible with the local demo service layer.
 */
// Small local-demo data access facade. It never makes network requests.
export { createDemoId, isDemoMode, readCollection, resetDemoData, writeCollection } from "./demoStore";
