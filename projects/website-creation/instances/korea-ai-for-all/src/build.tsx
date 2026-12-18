import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {websiteComponents} from '../../../engine/src/puck/website-components'
import {marketingComponents} from '../../../engine/src/puck/marketing-components'
import model from './site-model.json'
const registry:any={...websiteComponents,...marketingComponents}
const content=model.pages[0].puckData.content
const component=(id:string)=>{const item=content.find(x=>x.props.id===id)!;return registry[item.type].render(item.props)}
const evidence=[
 ['Официальный портал AI for All','Государственный портал · ссылки на все сервисы','https://ai4all.go.kr/'],
 ['Korea.net — запуск программы','Официальный новостной ресурс Республики Корея','https://www.korea.net/NewsFocus/Sci-Tech/view?articleId=304649'],
 ['Каталог сервисов','Официальное описание возможностей','https://ai4all.go.kr/page/service?dl=kt&tab=dl'],
 ['Yonhap — условия и бюджет','Агентство новостей · бесплатный базовый доступ и планы до 2030 г.','https://en.yna.co.kr/view/AEN20261215001300320?section=k-biz/index'],
 ['Reuters — финансирование','Независимое сообщение о распределении бюджета','https://www.reuters.com/business/media-telecom/south-korea-launch-free-homegrown-ai-service-challenge-foreign-rivals-2026-12-14/']
]
const comparisons=[
 ['Основной профиль','Связь и повседневные задачи','Экспертные помощники','Чат и документы'],
 ['Заявленные функции','Звонки, сообщения, KTX','Финансы, жильё, образование','KakaoTalk, справки, билеты'],
 ['Госуслуги','Документы и справки','Социальная поддержка и госуслуги','Справки и документы'],
 ['Базовый доступ','Заявлен бесплатным','Заявлен бесплатным','Заявлен бесплатным'],
 ['Доступ из США','Не проверен','Не проверен','Не проверен'],
 ['Открытый API / MCP','Не подтверждён','Не подтверждён','Не подтверждён']
]
function SectionHead({tag,title,body}:{tag:string,title:string,body?:string}) {return <div className="wc-section-head"><div><div className="wc-eyebrow">{tag}</div><h2>{title}</h2></div>{body&&<p>{body}</p>}</div>}
function Page(){return <html lang="ru"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>{model.pages[0].meta.title}</title><meta name="description" content={model.pages[0].meta.description}/><meta name="theme-color" content="#080d19"/><link rel="icon" href="/favicon.png"/><link rel="stylesheet" href="/style.css"/><script defer src="/main.js"/></head><body id="top">
<a className="skip" href="#main">К содержанию</a>{component('header')}
<main id="main">
<div className="hero-wrap">{component('hero')}<div className="hero-art" aria-label="Три сервиса программы AI for All"><div className="art-top"><span><i/> AI FOR ALL</span><span>KR · 2026</span></div><div className="orb"><div className="halo h1"/><div className="halo h2"/><div className="halo h3"/><div className="orb-core"><span>모두의</span><b>AI</b><small>ДЛЯ ВСЕХ</small></div></div><div className="art-bottom"><span><b>A.ll</b><small>SKT</small></span><span><b>EeumCube</b><small>KT</small></span><span><b>Dr. TalkTalk</b><small>KAKAO</small></span></div></div></div>
{component('facts')}
<div className="reveal">{component('services')}<div className="wc-shell service-note"><span className="status verified">● Официальные ссылки найдены</span><span>Страницы доступа: A.ll и Kakao — получены, EeumCube — адрес подтверждён порталом, прямая загрузка не подтверждена.</span></div></div>
<section id="compare" className="wc-section reveal"><div className="wc-shell"><SectionHead tag="СРАВНЕНИЕ" title="Одна программа — разные задачи" body="Не рейтинг качества: сравнение опубликованных возможностей и текущего статуса проверки."/><div className="table-wrap"><table><thead><tr><th scope="col">Характеристика</th><th scope="col">A.ll</th><th scope="col">EeumCube</th><th scope="col">Dr. TalkTalk</th></tr></thead><tbody>{comparisons.map(row=><tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell,i)=><td key={i} data-service={['A.ll','EeumCube','Dr. TalkTalk'][i]}>{cell}</td>)}</tr>)}</tbody></table></div></div></section>
<section id="funding" className="wc-section funding reveal"><div className="wc-shell"><SectionHead tag="ГОСУДАРСТВЕННЫЕ ИНВЕСТИЦИИ" title="250 млрд вон на 2027 год" body="Планируемый бюджет программы по сообщениям Yonhap и Reuters. Около $189 млн на момент публикации."/><div className="fund-grid"><div className="fund-main"><div className="fund-number">₩250<span> млрд</span></div><p>Планируемый бюджет · 2027</p><div className="budget-bar" role="img" aria-label="68 процентов, 170 миллиардов вон, вычислительные ресурсы; 32 процента, 80 миллиардов вон, остальная часть бюджета"><i/><i/></div><div className="fund-legend"><div><b>68% · ₩170 млрд</b><small>Вычислительные ресурсы</small></div><div><b>32% · ₩80 млрд</b><small>Остальная часть бюджета</small></div></div></div><div className="fund-aside"><span className="status planned">● Заявленный план</span><h3>Базовый доступ — бесплатно</h3><p>Общие ИИ-чаты и государственные сервисы планируется предоставлять без лимитов как минимум до 2030 года. Специальные функции могут быть платными.</p><a href={evidence[3][2]}>Условия по Yonhap ↗</a><a href={evidence[4][2]}>Распределение по Reuters ↗</a></div></div></div></section>
<div className="reveal">{component('timeline')}</div><div className="reveal">{component('benefits')}</div>
<section id="developers" className="wc-section reveal"><div className="wc-shell"><SectionHead tag="ДЛЯ РАЗРАБОТЧИКОВ" title="Что можно использовать в своих проектах?" body="Потребительский чат не равен бесплатному API. Интеграция F35 пока не одобрена и не выполнена."/><div className="dev-grid"><article><span className="status pending">● Требует проверки</span><h3>Модели-кандидаты</h3><p>A.X K2, Kanana, EXAONE — направления дальнейшего исследования. Точная связь с запущенными сервисами, версии и лицензии не подтверждены.</p></article><article><span className="status pending">● Не подтверждено</span><h3>API, MCP и автоматизация</h3><p>Не подтверждены открытый API, бесплатные квоты, доступ к весам или право автоматизированного и коммерческого использования.</p></article><article><span className="status pending">● Не тестировалось</span><h3>Международный доступ</h3><p>Проверить доступ из США, регистрацию без корейского номера, русский и английский языки, код, файлы и реальные лимиты.</p></article></div><div className="dev-callout"><strong>Следующий шаг для F35</strong><p>Сначала проверить официальные условия и нативные интерфейсы, затем провести ограниченные тесты только с разрешённым доступом. Не считать заявленный безлимит разрешением на автоматизацию.</p></div></div></section>
<section id="sources" className="wc-section reveal"><div className="wc-shell"><SectionHead tag="ПРОВЕРКА ФАКТОВ" title="Источники и прозрачность" body="Проверка публикаций: 18 декабря 2026. Сервисные возможности приведены как заявленные, а не как результаты наших практических испытаний."/><div className="check-grid"><article><span className="status verified">● Подтверждено</span><h3>Запуск и три сервиса</h3><p>Официальный портал и Korea.net.</p></article><article><span className="status planned">● Заявленный план</span><h3>Бюджет и безлимит</h3><p>Публикации Yonhap и Reuters; фактические квоты не измерены.</p></article><article><span className="status pending">● Не проверено</span><h3>Регион, регистрация, API</h3><p>Нет практической проверки, аккаунты не создавались.</p></article></div><div className="source-list">{evidence.map(([title,detail,url])=><a href={url} key={title}><div><strong>{title}</strong><small>{detail}</small></div><span aria-hidden="true">↗</span></a>)}</div><p className="disclaimer">Независимый справочник, не официальный портал. Не вводите персональные данные вне официальных сервисов и проверяйте условия идентификации и использования.</p></div></section>
<div className="reveal">{component('cta')}</div></main>{component('footer')}</body></html>}
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html','<!doctype html>'+renderToStaticMarkup(<Page/>))
for(const file of ['style.css','main.js'])writeFileSync('dist/'+file,readFileSync('src/'+file))

writeFileSync('dist/favicon.png',Buffer.from(readFileSync('src/favicon.base64','utf8').trim(),'base64'))
