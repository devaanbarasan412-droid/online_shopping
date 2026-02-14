/* SimpleShop cart behavior (no external deps) */
(function(){
  const CART_KEY = 'simpleShopCart_v1';

  function q(sel, ctx=document){ return ctx.querySelector(sel); }
  function qa(sel, ctx=document){ return Array.from(ctx.querySelectorAll(sel)); }

  function formatCurrency(n){ return '$' + Number(n).toFixed(2); }

  function loadCart(){ try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch(e){ return {}; } }
  function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

  function getCount(cart){ return Object.values(cart).reduce((s,i)=>s + (i.qty || 0), 0); }

  function renderCartCount(){ const cart = loadCart(); const count = getCount(cart); const el = q('#cart-count'); if(el) el.textContent = count; }

  function renderCartItems(){ const cart = loadCart(); const container = q('#cart-items'); container.innerHTML = ''; let total = 0;
    for(const id of Object.keys(cart)){
      const item = cart[id];
      total += item.price * item.qty;

      const div = document.createElement('div');
      div.className = 'cart-item';
      div.dataset.id = id;

      const img = document.createElement('img');
      img.src = item.image || '';
      img.alt = item.name || 'Product';

      const meta = document.createElement('div');
      meta.className = 'meta';

      const h4 = document.createElement('h4');
      h4.textContent = item.name || 'Product';

      const qtyWrapper = document.createElement('div');
      qtyWrapper.className = 'qty';
      qtyWrapper.textContent = 'Qty: ';

      const decBtn = document.createElement('button');
      decBtn.className = 'qty-btn';
      decBtn.dataset.action = 'dec';
      decBtn.textContent = '-';

      const qtyValue = document.createElement('span');
      qtyValue.className = 'qty-value';
      qtyValue.textContent = item.qty;

      const incBtn = document.createElement('button');
      incBtn.className = 'qty-btn';
      incBtn.dataset.action = 'inc';
      incBtn.textContent = '+';

      qtyWrapper.appendChild(decBtn);
      qtyWrapper.appendChild(qtyValue);
      qtyWrapper.appendChild(incBtn);

      const priceDiv = document.createElement('div');
      priceDiv.className = 'item-price';
      priceDiv.textContent = formatCurrency(item.price * item.qty);

      meta.appendChild(h4);
      meta.appendChild(qtyWrapper);
      meta.appendChild(priceDiv);

      const removeWrapper = document.createElement('div');
      const removeBtn = document.createElement('button');
      removeBtn.className = 'qty-btn remove-btn';
      removeBtn.dataset.action = 'remove';
      removeBtn.textContent = 'Remove';
      removeWrapper.appendChild(removeBtn);

      div.appendChild(img);
      div.appendChild(meta);
      div.appendChild(removeWrapper);
      container.appendChild(div);

      // attach listeners
      incBtn.addEventListener('click', ()=>changeQty(id, 1));
      decBtn.addEventListener('click', ()=>changeQty(id, -1));
      removeBtn.addEventListener('click', ()=>removeItem(id));
    }

    q('#cart-total').textContent = formatCurrency(total);
  }

  function changeQty(id, delta){ const cart = loadCart(); if(!cart[id]) return; cart[id].qty = Math.max(0, (cart[id].qty || 0) + delta); if(cart[id].qty === 0) delete cart[id]; saveCart(cart); renderCartItems(); renderCartCount(); }

  function removeItem(id){ const cart = loadCart(); if(cart[id]) delete cart[id]; saveCart(cart); renderCartItems(); renderCartCount(); }

  function addToCart(product){ const cart = loadCart(); if(!cart[product.id]) cart[product.id] = { ...product, qty:0 }; cart[product.id].qty += 1; saveCart(cart); renderCartCount(); }

  function escapeHtml(str){ return String(str).replace(/[&<>"']/g, (s)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[s]); }

  function showCart(){ q('#cart-drawer').classList.add('open'); q('#cart-backdrop').classList.add('open'); q('#cart-drawer').setAttribute('aria-hidden','false'); renderCartItems(); }
  function hideCart(){ q('#cart-drawer').classList.remove('open'); q('#cart-backdrop').classList.remove('open'); q('#cart-drawer').setAttribute('aria-hidden','true'); }

  document.addEventListener('DOMContentLoaded', ()=>{
    // wire add-to-cart buttons
    qa('.product-card').forEach(card=>{
      const btn = card.querySelector('.btn-primary');
      if(!btn) return;
      btn.addEventListener('click', ()=>{
        const id = card.dataset.id || ('p'+Math.random().toString(36).slice(2,9));
        const name = card.dataset.name || (card.querySelector('h3') && card.querySelector('h3').textContent) || 'Product';
        const price = Number(card.dataset.price || (card.querySelector('.price') && card.querySelector('.price').textContent.replace(/[^0-9.]/g,'')) || 0);
        const img = card.querySelector('img') && card.querySelector('img').src;
        addToCart({ id, name, price, image: img });
        renderCartCount();
      });
    });

    // cart open/close
    const cartBtn = q('#cart-button'); if(cartBtn) cartBtn.addEventListener('click', showCart);
    const closeBtn = q('#cart-close'); if(closeBtn) closeBtn.addEventListener('click', hideCart);
    const backdrop = q('#cart-backdrop'); if(backdrop) backdrop.addEventListener('click', hideCart);

    // checkout (demo)
    const checkout = q('#checkout-button'); if(checkout) checkout.addEventListener('click', ()=>{
      const cart = loadCart(); if(getCount(cart)===0){ alert('Your cart is empty.'); return; }
      alert('Checkout demo — cart total: ' + q('#cart-total').textContent + '\n(Implement real checkout to process orders.)');
    });

    // initial render
    renderCartCount();
  });

})();
