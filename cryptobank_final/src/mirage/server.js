
import { createServer } from 'miragejs'

export function makeServer({ environment = 'test' } = {}) {
  let server = createServer({
    environment,

    routes() {
      this.namespace = 'api'

      this.get('/account', () => {
        return {
          initial: 100000,
          current: 102350,
          drawdown: -3.2,
        }
      })

      this.get('/traders', () => {
        return {
          traders: [
            { id: 't1', name: 'alpha_pro', roi: 14, trades: 120 },
            { id: 't2', name: 'beta_trader', roi: 8, trades: 80 },
            { id: 't3', name: 'gamma_x', roi: 5, trades: 40 },
          ]
        }
      })

      // simulate 30 days with 70/30 strategy
      this.get('/simulate70_30', () => {
        const series = []
        let balance = 100000
        for (let d=1; d<=30; d++) {
          // simulate daily return between -2% and +2%
          const dailyReturn = (Math.random()*4 - 2) / 100
          const profit = balance * dailyReturn
          const reinvest = profit * 0.7
          const withdraw = profit * 0.3
          balance = balance + reinvest // we keep only reinvest
          series.push({ day: 'Day ' + d, balance: Math.round(balance), withdrawals: Math.round(withdraw) })
        }
        return { series }
      })

      this.post('/copy', (schema, request) => {
        const attrs = JSON.parse(request.requestBody)
        return { status: 'ok', copied: attrs.trader }
      })

      this.post('/notify', (schema, request) => {
        // mock sending notification to telegram/email
        const body = JSON.parse(request.requestBody)
        console.log('Mock notify:', body)
        return { ok: true }
      })
    }
  })

  return server
}
