class Student {
  name: string;
  id: string; 
  scores: number[];

  constructor(name: string, id: string) {
    this.name = name;
    this.id = id;
    this.scores = []; 
  }

  addScore(score: number): void {
    this.scores.push(score);
  }

  getAverage(): number {
    if (this.scores.length === 0) return 0; 
    const totalScore = this.scores.reduce((sum, current) => sum + current, 0);
    return totalScore / this.scores.length;
  }
}


const john = new Student("John", "68001");
john.addScore(85);
john.addScore(90);
john.addScore(78);

console.log(`${john.name}'s average score is: ${john.getAverage().toFixed(0)}`);