---
title: 留言板
description: 给站长留个言，也可以看看其他访客说了什么。
aside: false
comments: true
---

<section class="guestbook-wall" aria-labelledby="guestbook-heading">
  <div class="guestbook-head">
    <div><h2 id="guestbook-heading">留言弹幕</h2><p>审核通过的留言会出现在这里。</p></div>
    <a class="notebook-action" href="#post-comment" hidden>写留言</a>
  </div>
  <div class="guestbook-stage">
    <div class="guestbook-tracks" aria-hidden="true"></div>
    <div class="guestbook-controls" hidden>
      <button type="button" class="notebook-action" data-barrage="pause">暂停弹幕</button>
      <button type="button" class="notebook-action" data-barrage="fullscreen" hidden>全屏</button>
    </div>
    <p class="guestbook-state" role="status">留言服务暂未连接。</p>
  </div>
</section>
