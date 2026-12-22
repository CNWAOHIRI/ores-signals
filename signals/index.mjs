// Ores Tech | Agent Services
import {DOMParser} from 'linkedom'
export const feed='https://feeds.bbci.co.uk/news/business/rss.xml'
export async function fetchFeed(){
  const r=await fetch(feed,{redirect:'error',signal:AbortSignal.timeout(12000)})
  if(!r.ok) throw Error('Feed unavailable')
  const chunks=[]
  let size=0
  for await(const chunk of r.body){
    if((size+=chunk.length)>2000000) throw Error('Feed too large')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}
export async function signals({xml,company='',since,limit=10}){
  if(typeof company!=='string'||!Number.isInteger(limit)||limit<1||limit>50) throw Error()
  const cutoff=since===undefined?-Infinity:Date.parse(since)
  if(Number.isNaN(cutoff)) throw Error()
  const live=xml===undefined
  if(live) xml=await fetchFeed()
  if(typeof xml!=='string'||/<!DOCTYPE/i.test(xml)) throw Error()
  const doc=new DOMParser().parseFromString(xml,'text/xml')
  if(!doc.querySelector('rss,feed')) throw Error()
  const normalize=s=>s.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.join(' ')||''
  const term=normalize(company)
  if(company.trim()&&!term) throw Error()
  const rows=[]
  let skipped=0
  for(const item of doc.querySelectorAll('item,entry')){
    const field=q=>item.querySelector(q)?.textContent.trim()
    const title=field('title')
    const time=Date.parse(field('pubDate,published,updated'))
    try{
      const url=new URL(item.querySelector('link')?.getAttribute('href')||field('link'))
      if(!['https:','http:'].includes(url.protocol)||!title||!Number.isFinite(time)) throw Error()
      if(time<cutoff||(term&&!(' '+normalize(title+' '+(field('description,summary')||''))+' ').includes(' '+term+' '))) continue
      url.hash=''
      for(const key of [...url.searchParams.keys()]) if(key.startsWith('utm_')) url.searchParams.delete(key)
      rows.push({title,url:url.href,published:new Date(time).toISOString()})
    }catch{skipped++}
  }
  const seen=new Set()
  const items=rows.sort((a,b)=>b.published.localeCompare(a.published)).filter(r=>{
    if(seen.has(r.url)) return false
    seen.add(r.url)
    return true
  })
  return {source:live?feed:'supplied',skipped,duplicates:rows.length-items.length,items:items.slice(0,limit)}
}
