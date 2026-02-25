import ForexRateAPI from '../src/index';
// import ForexRateAPI from 'forexrateapi-ts';

const apiKey = 'REPLACE_ME';
const api = new ForexRateAPI(apiKey);

(async function() {
  try {
    var result;

    result = await api.fetchSymbols();
    console.log(result.data);

    result = await api.fetchLive('USD', ['AUD', 'CAD', 'GBP', 'JPY']);
    console.log(result.data);

    result = await api.fetchHistorical('2024-02-05', 'USD', ['AUD', 'CAD', 'GBP', 'JPY']);
    console.log(result.data);

    result = await api.hourly('USD', 'EUR', '2024-02-05', '2024-02-05');
    console.log(result.data);

    result = await api.ohlc('USD', 'EUR', '2024-02-05', null);
    console.log(result.data);

    result = await api.convert('USD', 'EUR', 100, '2024-02-05');
    console.log(result.data);

    result = await api.timeframe('2024-02-05', '2024-02-06', 'USD', ['AUD', 'CAD', 'GBP', 'JPY']);
    console.log(result.data);

    result = await api.change('2024-02-05', '2024-02-06', 'USD', ['AUD', 'CAD', 'GBP', 'JPY'], null);
    console.log(result.data);

    result = await api.usage();
    console.log(result.data);
  } catch (error) {
    console.error('An error occurred:', error);
  }
})();
