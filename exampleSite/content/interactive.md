---
title: "Interactive"
interactive: true
---

All five levels:
{{< badges >}}

<div class="onix-controls">
  <span>Sort:</span>
  <button data-onix-for="#items" data-onix-sort-key="name" data-onix-sort-type="text">Name</button>
  <button data-onix-for="#items" data-onix-sort-key="score" data-onix-sort-type="num">Score</button>
  <span>Level:</span>
  <button data-onix-for="#items" data-onix-filter="level:fatal" aria-pressed="false">fatal</button>
  <button data-onix-for="#items" data-onix-filter="level:error" aria-pressed="false">error</button>
  <button data-onix-for="#items" data-onix-filter="level:warn" aria-pressed="false">warn</button>
  <span>Env:</span>
  <button data-onix-for="#items" data-onix-filter="env:prod" aria-pressed="false">prod</button>
  <button data-onix-for="#items" data-onix-filter="env:demo" aria-pressed="false">demo</button>
  <span>Shown: <span data-onix-count-for="#items">5</span></span>
</div>

<div class="onix-sticky"><strong>Package</strong> / level / score</div>

<div id="items" data-onix-sort>
  <details data-s-name="openssl" data-s-score="9.8" data-f-level="fatal" data-f-env="prod demo">
    <summary>openssl <span class="badge badge--fatal">CRITICAL</span> 9.8</summary>
    <p>Details for openssl.</p>
  </details>
  <details data-s-name="curl" data-s-score="7.5" data-f-level="error" data-f-env="prod">
    <summary>curl <span class="badge badge--error">HIGH</span> 7.5</summary>
    <p>Details for curl.</p>
  </details>
  <details data-s-name="zlib" data-s-score="5.3" data-f-level="warn" data-f-env="demo">
    <summary>zlib <span class="badge badge--warn">MEDIUM</span> 5.3</summary>
    <p>Details for zlib.</p>
  </details>
  <details data-s-name="bash" data-s-score="3.1" data-f-level="info" data-f-env="prod">
    <summary>bash <span class="badge badge--info">LOW</span> 3.1</summary>
    <p>Details for bash.</p>
  </details>
  <details data-s-name="tzdata" data-f-level="debug" data-f-env="demo">
    <summary>tzdata <span class="badge badge--debug">NONE</span> (no score)</summary>
    <p>Details for tzdata. This item has no score, so it sorts last.</p>
  </details>
</div>
