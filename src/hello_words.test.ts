import { hello } from './hello_words';

describe('test hello', () => {
  it('should return hello world', () => {
    expect(hello()).toBe('Hello world!');
  });
});
