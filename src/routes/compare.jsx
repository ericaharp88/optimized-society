import {createFileRoute,redirect} from '@tanstack/react-router';

// Preserve old links without exposing the retired price tool.
export const Route=createFileRoute('/compare')({staticData: { sitemap: false },
 beforeLoad:()=>{throw redirect({to:'/vendors',search:{category:'Peptides',page:0},statusCode:301});},
});
