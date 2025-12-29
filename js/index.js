class App {
  counter = 0
  fontSize = 1

  increaseCounter() {
    if (this.counter >= 6) return
    this.counter++
  }

  decreaseCounter() {
    if (this.counter < 1) return
    this.counter--
  }

  resetCounter() {
    this.counter = 0
  }

  increaseFontSize() {
    if (this.fontSize >= 6) return
    this.fontSize += 1
  }

  decreaseFontSize() {
    if (this.fontSize <= 1) return
    this.fontSize -= 1
  }

  resetFontSize() {
    this.fontSize = 1
  }

  handleIncreaseFontSize = () => {
    this.increaseFontSize()
    this.increaseCounter()
  }

  handleDecreaseFontSize = () => {
    this.decreaseFontSize()
    this.decreaseCounter()
  }

  handleResetFontSize = () => {
    this.resetFontSize()
    this.resetCounter()
  }

  render() {
    document.body.innerHTML = `
      <div style="margin-bottom: 20px; display: flex; gap: 16px;">
        <button class="btn btn-primary" id="increaseFontSize">Increase Font Size</button>
        <button class="btn btn-secondary" id="decreaseFontSize">Decrease Font Size</button>
        <button class="btn btn-danger" id="resetFontSize">Reset Font Size</button>
      </div>
        <p id="message" style="font-size: ${this.fontSize}em;">Hi Guys...</p>
        <p id="counter-display">${this.counter}</p>
    `
  }

  bindEvents() {
    document.getElementById('increaseFontSize').onclick = () => {
      this.handleIncreaseFontSize()
      this.updateUI()
    }
    document.getElementById('decreaseFontSize').onclick = () => {
      this.handleDecreaseFontSize()
      this.updateUI()
    }
    document.getElementById('resetFontSize').onclick = () => {
      this.handleResetFontSize()
      this.updateUI()
    }
  }

  updateUI() {
    document.querySelector('#counter-display').innerText = this.counter
    document.querySelector('#message').style.fontSize = `${this.fontSize}em`
  }

  constructor() {
    this.render()
    this.bindEvents()
  }
}

const app = new App()
