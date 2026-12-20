import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/skin-care")({beforeLoad:()=>{throw redirect({to:"/vendors",statusCode:301})}});
