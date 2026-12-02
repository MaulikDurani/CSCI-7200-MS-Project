WebChat.default.init({
        selector: '#rasa-webchat',
        initPayload: '/start',
          socketUrl: '',
          socketPath: '/chatbot/socket.io/',
          title: 'Чат',
          inputTextFieldHint: 'Напишите сообщение..',
          connectingText: 'Подключение..',
          docViewer: false,
          hideWhenNotConnected: true,
          customMessageDelay: () => 500,
          params: {
            images: {
              dims: {
                width: 300,
                height: 200
              }
            },
            storage: 'session'
          }
      })