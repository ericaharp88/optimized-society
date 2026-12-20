import {describe,it,expect} from 'vitest';
import {validateScrapeUrl} from '@/lib/catalog.server';
describe('Vendor price refresh destinations',()=>{
 it('allows the original vendor HTTPS destination',()=>expect(validateScrapeUrl('https://www.scantifix.com/example').hostname).toBe('www.scantifix.com'));
 it('rejects private hosts and destination substitutions',()=>{for(const url of ['http://www.scantifix.com','https://localhost','https://127.0.0.1','https://www.scantifix.com.attacker.com','https://user:pass@www.scantifix.com','https://www.scantifix.com:8080'])expect(()=>validateScrapeUrl(url)).toThrow();});
});
