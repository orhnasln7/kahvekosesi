$(function () {
  let toplam = 0;

  $('.filtre').on('click', function () {
    const secim = $(this).data('kategori');
    $('.filtre').removeClass('aktif');
    $(this).addClass('aktif');
    $('.kart').hide();

    if (secim === 'hepsi') {
      $('.kart').fadeIn(300);
    } else {
      $('.kart[data-kategori="' + secim + '"]').fadeIn(300);
    }
  });

  $('.detay-dugme').on('click', function () {
    const dugme = $(this);
    const detay = dugme.siblings('.detay');

    detay.slideToggle(200, function () {
      dugme.text(detay.is(':visible') ? 'Gizle' : 'Detay');
    });
  });

  $('#detaylari-kapat').on('click', function () {
    $('.detay:visible').slideUp(200);
    $('.detay-dugme').text('Detay');
  });

  $('.sepete-ekle').on('click', function () {
    const kart = $(this).closest('.kart');
    const urunAdi = kart.find('h3').text();
    const fiyat = Number(kart.data('fiyat'));

    $('#sepet-listesi').append('<li>' + urunAdi + ' - ' + fiyat + ' TL</li>');
    toplam += fiyat;
    $('#sepet-toplam').html('<strong>Toplam:</strong> ' + toplam + ' TL');
  });

  $('#sepeti-temizle').on('click', function () {
    toplam = 0;
    $('#sepet-listesi').empty();
    $('#sepet-toplam').html('<strong>Toplam:</strong> 0 TL');
  });
});
