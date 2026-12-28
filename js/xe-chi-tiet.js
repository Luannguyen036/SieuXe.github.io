(function () {
  var cards = Array.from(document.querySelectorAll('.xe-vn-card'));
  if (!cards.length) return;

  // Only official, color-specific vehicle images discovered in current manufacturer pages are offered.
  var realColorVariants = {
    vf3: {
      source: 'https://shop.vinfastauto.com/vn_vi/greenfuture-cars-deposit-list-cars.html',
      colors: [
        ['Trắng ngà · Infinity Blanc', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dw6d3a366b/images/VF3/TI1BV/CE18.webp'],
        ['Xám · Zenith Grey', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dw0c0756e9/images/VF3/TI1BV/CE1V.webp'],
        ['Đỏ · Solar Ruby', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dw21828d23/images/VF3/TI1BV/CE2Q.webp'],
        ['Vàng nóc trắng · Summer Yellow', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dw6f9e51df/images/VF3/TI1BV/181U.webp'],
        ['Xanh dương nóc trắng · Sky Blue', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dw351a2879/images/VF3/TI1BV/181Y.webp'],
        ['Hồng nóc trắng · Rose Pink', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dwb8b9cf2c/images/VF3/TI1BV/1821.webp'],
        ['Xanh lá · Urban Mint', 'https://shop.vinfastauto.com/on/demandware.static/-/Sites-app_vinfast_vn-Library/default/dw4344702c/images/VF3/TI1BV/CE1W.webp']
      ]
    },
    vf5: {
      source: 'https://vinfastauto.com/vn_vi/dat-coc-xe-dien-vf5',
      colors: [
        ['Xám · Zenith Grey', 'https://static-cms-prod.vinfastauto.com/statics/car/vf5/xe-dien-vinfast-vf5-ngoai-that-mau-xam-toan-canh-desktop.webp'],
        ['Vàng phối nóc đen · Summer Yellow Body - Jet Black Roof', 'https://static-cms-prod.vinfastauto.com/statics/car/vf5/xe-dien-vinfast-vf5-mau-vang-ban-tre-nang-dong-desktop.webp']
      ]
    },
    vf6: {
      source: 'https://vinfastauto.com/vn_vi/dat-coc-xe-dien-vf6',
      colors: [
        ['Đỏ · Solar Ruby', 'https://static-cms-prod.vinfastauto.com/statics/car/vf6/hinh-anh-xe-vinfast-vf6-logo-vf6-mau-do-desktop.webp'],
        ['Xanh mint · Urban Mint', 'https://static-cms-prod.vinfastauto.com/statics/car/vf6/hinh-anh-vinfast-vf6-ngoai-that-mau-xanh-mint-duong-nui-desktop.webp']
      ]
    },
    xforce: {
      source: 'https://www.mitsubishi-motors.com.vn/en/xforce',
      colors: [
        ['Đen · ảnh xe Mitsubishi Xforce', 'https://www.mitsubishi-motors.com.vn/w/wp-content/uploads/2024/01/RV-Den-2-1.png'],
        ['Trắng · ảnh xe Mitsubishi Xforce', 'https://www.mitsubishi-motors.com.vn/w/wp-content/uploads/2024/01/RV-Trang-2.png'],
        ['Đỏ · ảnh xe Mitsubishi Xforce', 'https://www.mitsubishi-motors.com.vn/w/wp-content/uploads/2024/01/RV-Do-2.png']
      ]
    },
    vios: {
      source: 'https://www.toyota.com.vn/vios?gradeId=1514',
      colors: [
        ['Đỏ (Vios 1.5E-CVT · mã 3R3)', 'https://www.toyota.com.vn/compression/webp?u=%2FResources%2FVehicles%2F318%2F1514%2Fexterior-colors%2F51fb53ab4c1e9e7e990087e749f27cab-c6e3a2e2e3.png%3Fv%3D8c1908fda2%26width%3D768&q=80'],
        ['Trắng (Vios 1.5G-CVT · mã 040)', 'https://www.toyota.com.vn/compression/webp?u=%2FResources%2FVehicles%2F318%2F532%2Fexterior-colors%2F2114229c7c3bd82e42ce3edb22d0db60-73e9afa67a.png%3Fv%3De8048bc95a%26width%3D768&q=80']
      ]
    },
    ranger: {
      source: 'https://www.ford.com.vn/showroom/trucks/ford-ranger/',
      colors: [
        ['Cam Ignite Orange (ảnh Ranger Wildtrak 3.0)', 'https://www.ford.com.vn/content/dam/na/ford/vi_vn/nameplate/ranger/2026/overview/modelwalk/wildtrak/ford-homepage-vn-modelwalk-1440x850-side-front-view-of-wildtrak-3-L-in-ignite-orange-solid.webp'],
        ['Bạc Iconic Silver (ảnh Ranger XLS)', 'https://www.ford.com.vn/content/dam/na/ford/vi_vn/nameplate/ranger/2026/overview/modelwalk/xls/ford-homepage-vn-modelwalk-1440x850-side-front-view-of-xls-in-iconic-silver.webp'],
        ['Trắng Arctic White (ảnh Ranger XLS 4x2)', 'https://www.ford.com.vn/content/dam/na/ford/vi_vn/nameplate/ranger/2026/overview/modelwalk/xls/ford-homepage-vn-modelwalk-1400x850-side-front-view-of-xls-4-x-2-in-arctic-white.webp']
      ]
    }
  };

  var dialog = document.createElement('dialog');
  dialog.className = 'xe-detail-dialog';
  dialog.setAttribute('aria-labelledby', 'xe-detail-title');
  dialog.innerHTML = '<div class="xe-detail-shell"><header class="xe-detail-header"><div><p class="xe-detail-kicker">APEX MOTORS · THÔNG TIN MẪU XE</p><h2 id="xe-detail-title">Mẫu xe</h2></div><button class="xe-detail-close" type="button" aria-label="Đóng chi tiết">×</button></header><div class="xe-detail-layout"><section class="xe-detail-visual"><img class="xe-detail-photo" alt="Ảnh xe tham khảo"><div class="xe-color-picker" hidden><p class="xe-color-heading">Màu xe có ảnh chính hãng</p><div class="xe-color-options"></div><p class="xe-color-footnote"></p></div><p class="xe-detail-image-source"></p></section><section class="xe-detail-info"><div class="xe-detail-description"></div><div class="xe-detail-data"></div></section></div></div>';
  document.body.appendChild(dialog);

  var largePhoto = dialog.querySelector('.xe-detail-photo');
  var options = dialog.querySelector('.xe-color-options');
  var picker = dialog.querySelector('.xe-color-picker');
  var photoSource = dialog.querySelector('.xe-detail-image-source');

  cards.forEach(function (card) {
    var photo = card.querySelector('.xe-vn-photo');
    var info = card.querySelector('.thong-tin-xe');
    var image = photo.querySelector('img');
    var title = info.querySelector('h3');

    function openDetails() {
      var model = card.dataset.model;
      var variants = realColorVariants[model];
      dialog.querySelector('#xe-detail-title').textContent = title.textContent + ' · ' + card.dataset.brandName;

      var description = dialog.querySelector('.xe-detail-description');
      description.replaceChildren();
      var brandLine = document.createElement('p');
      brandLine.className = 'xe-detail-brand';
      brandLine.textContent = info.querySelector('p').textContent;
      var summary = document.createElement('p');
      summary.textContent = info.querySelector('.mo-ta-xe').textContent;
      description.append(brandLine, summary);
      dialog.querySelector('.xe-detail-data').replaceChildren(card.querySelector('.xe-vn-data').cloneNode(true));
      var actions = dialog.querySelector('.xe-purchase-actions');
      if (!actions) { actions = document.createElement('div'); actions.className = 'xe-purchase-actions'; dialog.querySelector('.xe-detail-info').appendChild(actions); }
      actions.replaceChildren();
      var cart = [];
      try { cart = JSON.parse(localStorage.getItem('apexInquiryCart') || '[]'); } catch (error) { cart = []; }
      var addCart = document.createElement('button'); addCart.type = 'button'; addCart.className = 'xe-add-cart'; addCart.textContent = 'THÊM VÀO GIỎ HỎI MUA';
      addCart.addEventListener('click', function () {
        var item = { model: model, title: title.textContent.trim() + ' · ' + card.dataset.brandName };
        if (!cart.some(function (entry) { return entry.model === item.model; })) cart.push(item);
        try { localStorage.setItem('apexInquiryCart', JSON.stringify(cart)); } catch (error) {}
        addCart.textContent = 'ĐÃ THÊM · ' + cart.length + ' XE TRONG GIỎ';
      });
      var buyNow = document.createElement('a'); buyNow.className = 'xe-buy-now'; buyNow.textContent = 'GỬI YÊU CẦU MUA XE';
      buyNow.href = 'lienhe.html?xe=' + encodeURIComponent(card.dataset.brandName + ' ' + title.textContent.trim());
      actions.append(addCart, buyNow);

      largePhoto.src = image.src;
      largePhoto.alt = image.alt;
      options.replaceChildren();
      if (variants && variants.colors.length) {
        picker.hidden = false;
        variants.colors.forEach(function (entry, index) {
          var button = document.createElement('button');
          button.type = 'button';
          button.className = 'xe-real-color-option';
          var swatch = document.createElement('img');
          swatch.className = 'xe-real-color-thumb';
          swatch.src = entry[1];
          swatch.alt = '';
          swatch.loading = 'lazy';
          var label = document.createElement('span');
          label.className = 'xe-real-color-name';
          label.textContent = entry[0];
          button.append(swatch, label);
          button.addEventListener('click', function () {
            largePhoto.src = entry[1];
            largePhoto.alt = image.alt + ' · ' + entry[0];
            options.querySelectorAll('button').forEach(function (item) { item.setAttribute('aria-pressed', 'false'); });
            button.setAttribute('aria-pressed', 'true');
          });
          button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
          options.appendChild(button);
        });
        variants.colors[0] && (largePhoto.src = variants.colors[0][1]);
        photoSource.replaceChildren(document.createTextNode('Ảnh màu theo trang hãng: '));
        var officialLink = document.createElement('a');
        officialLink.href = variants.source; officialLink.target = '_blank'; officialLink.rel = 'noopener noreferrer'; officialLink.textContent = 'mở nguồn chính hãng ↗';
        photoSource.appendChild(officialLink);
        dialog.querySelector('.xe-color-footnote').textContent = 'Ảnh phiên bản/màu thực tế do hãng công bố; các lựa chọn có thể khác theo phiên bản và thời điểm.';
      } else {
        picker.hidden = true;
        var imageLink = photo.querySelector('figcaption a');
        photoSource.replaceChildren(document.createTextNode('Ảnh tham khảo'));
        if (imageLink) {
          var source = document.createElement('a'); source.href = imageLink.href; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = ' · nguồn ảnh ↗'; photoSource.appendChild(source);
        }
      }
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    }

    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', 'Mở thông tin ' + title.textContent);
    image.addEventListener('click', openDetails);
    image.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDetails(); }
    });
    title.tabIndex = 0;
    title.setAttribute('role', 'button');
    title.setAttribute('aria-label', 'Mở thông tin ' + title.textContent);
    title.addEventListener('click', openDetails);
    title.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDetails(); }
    });
  });

  dialog.querySelector('.xe-detail-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
})();
