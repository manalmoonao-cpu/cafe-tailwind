import './style.css'

const menuBtn = document.querySelector('#menu-btn')
const menu = document.querySelector('#menu')

menuBtn.addEventListener('click', () => {
  const isHidden = menu.classList.toggle('hidden')
  menu.classList.toggle('flex', !isHidden)
  menuBtn.setAttribute('aria-expanded', String(!isHidden))
})

function Card({ title, text, price }) {
  return `
    <article class="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-800">
      <h3 class="text-xl font-bold">${title}</h3>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">${text}</p>
      <p class="mt-4 font-bold text-brand-500">${price}</p>
    </article>`
}

const products = [
  { title: 'إسبريسو', text: 'قهوة مركزة بنكهة غنية.', price: '8 د.ل' },
  { title: 'لاتيه', text: 'إسبريسو مع حليب ناعم.', price: '10 د.ل' },
  { title: 'كرواسون', text: 'معجنات طازجة كل صباح.', price: '6 د.ل' },
]

document.querySelector('#cards').innerHTML = products.map(Card).join('')