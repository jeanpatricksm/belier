import { titulos } from './roteiro'

/** Encontra as peças da animação pelo atributo data-filme dos componentes. */
export function reunirPecas(raiz: HTMLElement) {
  const todas = <T extends Element>(nome: string, dentro: Element = raiz) => [...dentro.querySelectorAll<T>(`[data-filme="${nome}"]`)]
  const uma = <T extends Element>(nome: string) => {
    const [peca] = todas<T>(nome)
    if (!peca) throw new Error(`Faltou a peça "${nome}" na animação do hero`)
    return peca
  }
  const html = (nome: string) => uma<HTMLElement>(nome)
  const svg = (nome: string) => uma<SVGGraphicsElement>(nome)
  const htmls = (nome: string) => todas<HTMLElement>(nome)
  const svgs = (nome: string) => todas<SVGGraphicsElement>(nome)
  const digitando = html('digitando')

  return {
    painel: html('painel'),
    corAtual: html('corAtual'),
    corNova: html('corNova'),
    aneis: svg('aneis'),
    tela: html('tela'),
    escala: html('escala'),
    partes: html('partes'),
    parte: htmls('parte'),
    progresso: htmls('progresso'),
    titulos: htmls('titulo').map((elemento, i) => ({ ...titulos[i], elemento, letras: todas<HTMLElement>('letra', elemento) })),

    areaConversa: html('areaConversa'),
    mensagens: html('mensagens'),
    mensagem: htmls('mensagem'),
    marcados: htmls('marcado'),
    digitando,
    pontinhos: [...digitando.children] as HTMLElement[],
    campo: html('campo'),
    enviar: html('enviar'),

    giro: svg('giro'),
    objeto: svg('objeto'),
    forma: svg('forma'),
    sombra: svg('sombra'),
    textoPedido: svg('textoPedido'),
    respostas: svgs('resposta'),

    abaPasta: svg('abaPasta'),
    frentePasta: svg('frentePasta'),
    selo: svg('selo'),
    folhas: svgs('folha'),

    analise: svg('analise'),
    caminho: uma<SVGPathElement>('caminho'),
    estacoes: svgs('estacao'),
    estacoesFeitas: svgs('estacaoFeita'),
    halo: svg('halo'),

    contrato: svg('contrato'),
    linhasDoContrato: svgs('linhaDoContrato'),
    assinatura: svg('assinatura'),
    carimbo: svg('carimbo'),
    ondas: svgs('onda'),
    particulas: svgs('particula'),
    brilhos: svgs('brilho'),

    haste: svg('haste'),
    furoChave: svg('furoChave'),
  }
}

export type Pecas = ReturnType<typeof reunirPecas>

// ---------- atalhos para mexer nas peças ----------

export function transformar(peca: Element, transformacao: string) {
  peca.setAttribute('transform', transformacao)
}

export function mostrar(peca: SVGElement, visivel: boolean) {
  peca.style.display = visivel ? '' : 'none'
}

export function opacidade(peca: SVGElement, valor: number) {
  peca.setAttribute('opacity', valor.toFixed(3))
  mostrar(peca, valor >= 0.004)
}

export function posicionar(x: number, y: number, rotacao = 0, escala = 1) {
  return `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotacao.toFixed(2)}) scale(${escala.toFixed(4)})`
}

/** Desenha um traço aos poucos, de 0 a 1. O caminho precisa ter pathLength={1}. */
export function riscar(peca: SVGElement, quanto: number) {
  mostrar(peca, quanto > 0.004)
  peca.setAttribute('stroke-dasharray', `${quanto.toFixed(3)} 2`)
}

/** Desenha um retângulo com o centro na origem. */
export function retangulo(peca: Element, largura: number, altura: number, raio: number) {
  const medidas = {
    x: -largura / 2,
    y: -altura / 2,
    width: Math.max(0.1, largura),
    height: Math.max(0.1, altura),
    rx: Math.max(0, Math.min(raio, largura / 2, altura / 2)),
  }
  for (const [nome, valor] of Object.entries(medidas)) peca.setAttribute(nome, valor.toFixed(2))
}

export function misturarCores(de: string, para: string, quanto: number) {
  return `color-mix(in srgb, ${para} ${(quanto * 100).toFixed(1)}%, ${de})`
}
