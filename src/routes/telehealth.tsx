import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/telehealth")({beforeLoad:()=>{throw redirect({to:"/vendors",statusCode:301})}});
