const ChristmasLetters = {
  key: 'cartinhas-papai-noel',

  getAll() {
    try {
      const value = JSON.parse(localStorage.getItem(this.key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  },

  save(letter) {
    const letters = this.getAll();
    letters.unshift({
      id: Date.now(),
      nome: letter.nome,
      idade: Number(letter.idade),
      cidade: letter.cidade,
      estado: letter.estado,
      mensagem: letter.mensagem,
      criado_em: new Date().toISOString(),
    });
    localStorage.setItem(this.key, JSON.stringify(letters));
  },
};
