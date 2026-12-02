/**
     * Проверяем данные всех доступных партнерских сетей в url-параметрах. Если есть - сохраняем в cookie.
     */
    Site.App.CpaPartners.Main.checkAllCpaCookieAndSave();

    /**
     * Подготовка пикселей к рендеру
     */
    Site.App.CpaPartners.Main.preparePixelsForRender({
        availability: {
            actionpay: '1',
            advertise: '1'
        },
        bill_id: '',
        payment: '0',
        user_id: ''
    });

    /**
     * Рендер пикселей на странице
     */
    Site.App.CpaPartners.Main.renderAllPixels();