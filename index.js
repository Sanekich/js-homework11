import{r as e}from"./assets/rolldown-runtime-QTnfLwEv.js";import{n as t,r as n,t as r}from"./assets/vendor-B7ITKTlN.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var i=e(n(),1),a=`56671223-37e43b5ca49c43ffc47d09138`,o=`https://pixabay.com/api/`;function s(e){return t.get(o,{params:{key:a,q:e,image_type:`photo`,orientation:`horizontal`,safesearch:!0}}).then(e=>e.data)}var c=e(r(),1),l=document.querySelector(`.gallery`),u=document.querySelector(`.loader-container`),d=new c.default(`.gallery a`);function f(){l.innerHTML=``}function p(){u.classList.remove(`is-hidden`)}function m(){u.classList.add(`is-hidden`)}function h(e){let t=e.map(e=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${e.largeImageURL}">
            <img
              class="gallery-image"
              src="${e.webformatURL}"
              alt="${e.tags}"
            />
          </a>

          <div class="image-info">
            <div class="info-item">
              <p class="info-label">Likes</p>
              <p class="info-value">${e.likes}</p>
            </div>

            <div class="info-item">
              <p class="info-label">Views</p>
              <p class="info-value">${e.views}</p>
            </div>

            <div class="info-item">
              <p class="info-label">Comments</p>
              <p class="info-value">${e.comments}</p>
            </div>

            <div class="info-item">
              <p class="info-label">Downloads</p>
              <p class="info-value">${e.downloads}</p>
            </div>
          </div>
        </li>
      `).join(``);l.insertAdjacentHTML(`beforeend`,t),d.refresh()}document.querySelector(`.form`).addEventListener(`submit`,g);function g(e){e.preventDefault();let t=e.currentTarget.elements[`search-text`].value.trim();if(t===``){i.default.error({message:`Please enter a search term!`,position:`topRight`});return}f(),p(),s(t).then(t=>{if(t.hits.length===0){i.default.error({message:`Sorry, there are no images matching your search query. Please try again!`,position:`topRight`});return}h(t.hits),e.currentTarget.reset()}).catch(e=>{i.default.error({message:`Something went wrong. Please try again later.`,position:`topRight`}),console.error(e)}).finally(()=>{m()}),console.log(t)}
//# sourceMappingURL=index.js.map