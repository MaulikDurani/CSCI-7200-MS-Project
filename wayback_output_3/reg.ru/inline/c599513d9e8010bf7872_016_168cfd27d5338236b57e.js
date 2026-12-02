/**
     * Проверяем данные всех доступных партнерских сетей в url-параметрах. Если есть - сохраняем в cookie.
     */
    Site.App.CpaPartners.checkAllCpaCookieAndSave();

    /**
     * Подготовка пикселей к рендеру
     */
    Site.App.CpaPartners.preparePixelsForRender({
        availability: {
            cpaexchange: '1',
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
    Site.App.CpaPartners.renderAllPixels();