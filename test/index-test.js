const assert = require('node:assert/strict')
const handler = require('../index').handler

describe('Alexa handler', function () {
  it('returns an Alexa response from an async handler', async function () {
    const requestEnvelope = {
      version: '1.0',
      session: {
        new: true,
        sessionId: 'session',
        application: { applicationId: 'app' },
        user: { userId: 'user' },
        attributes: {}
      },
      context: {
        System: {
          application: { applicationId: 'app' },
          user: { userId: 'user' },
          device: { deviceId: 'device', supportedInterfaces: {} },
          apiEndpoint: 'https://api.amazonalexa.com',
          apiAccessToken: 'token'
        }
      },
      request: {
        type: 'IntentRequest',
        requestId: 'request',
        timestamp: new Date().toISOString(),
        locale: 'en-US',
        intent: {
          name: 'AMAZON.HelpIntent',
          confirmationStatus: 'NONE',
          slots: {}
        }
      }
    }

    const response = await handler(requestEnvelope, {})

    assert.match(response.response.outputSpeech.ssml, /temperature, humidity, or status/)
  })
})
