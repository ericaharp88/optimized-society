import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/calculators")({staticData: { sitemap: false },beforeLoad:()=>{throw redirect({to:"/calculator",statusCode:301})}});
