import alunos from "../models/Aluno.js";
class AlunoController {
  static listarAlunos(req, res) { return res.status(200).json(alunos); }
  static recuperarAlunoPorId(req, res) {
    const id = Number(req.params.id);
    const aluno = alunos.find(a => a.id === id);
    if (!aluno) return res.status(404).json({ message: "Aluno não encontrado!" });
    return res.status(200).json(aluno);
  }
  static medias(req, res) {
    const r = alunos.map(a => ({ nome: a.nome, media: ((Number(a.nota1)+Number(a.nota2))/2) }));
    return res.status(200).json(r);
  }
  static aprovados(req, res) {
    const r = alunos.map(a => {
      const m=(Number(a.nota1)+Number(a.nota2))/2;
      return { nome:a.nome, status:m>=6?"aprovado":"reprovado" };
    });
    return res.status(200).json(r);
  }
  static cadastrarAluno(req, res) {
    const { id, nome, ra, nota1, nota2 } = req.body;
    if (alunos.find(a=>a.id===id)) return res.status(400).json({ message:"ID já existe!" });
    const novo={ id:Number(id), nome, ra, nota1:Number(nota1), nota2:Number(nota2)};
    alunos.push(novo);
    return res.status(201).json(novo);
  }
  static atualizarAluno(req, res) {
    const id = Number(req.params.id);
    const idx = alunos.findIndex(a => a.id === id);
    if (idx === -1) return res.status(404).json({ message:"Aluno não encontrado!" });
    const { nome, ra, nota1, nota2 } = req.body;
    alunos[idx]={ id, nome, ra, nota1:Number(nota1), nota2:Number(nota2) };
    return res.status(200).json(alunos[idx]);
  }
  static apagarAluno(req, res) {
    const id=Number(req.params.id);
    const idx=alunos.findIndex(a=>a.id===id);
    if(idx===-1)return res.status(404).json({message:"Aluno não encontrado!"});
    alunos.splice(idx,1);
    return res.status(200).json({message:"Aluno removido!"});
  }
}
export default AlunoController;