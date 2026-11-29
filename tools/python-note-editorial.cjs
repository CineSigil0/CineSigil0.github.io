const navigation = '/notes/start-here/#python-notes';
const mergedNotes = new Set(['Fluent Python 学习入口.md', 'Fluent python个人翻译版.md']);

function cleanPythonProse(value) {
  return value
    .replace(/从?《Fluent Python》(的)?(?:视角|角度)[：:]\s*/gi, '')
    .replace(/（Fluent Python 的重点）/gi, '')
    .replace(/在《Fluent Python》里的定位/gi, '的定位')
    .replace(/回到《Fluent Python》这段话的核心意思/gi, '核心意思')
    .replace(/和你现在的学习路径怎么对应到《Fluent Python》/gi, '如何安排后续学习')
    .replace(/你未来要读《Fluent Python》的\s*[“"]函数式编程[”"]\s*部分，/gi, '后续学习函数式编程时，')
    .replace(/《Fluent Python》里的\s*/gi, '')
    .replace(/(?:《Fluent Python》|\bFluent Python\b)/gi, 'Python 学习笔记')
    .replace(/（(?:全章已译，)?书内第[^）]+页）/g, '')
    .replace(/据书内第[^。]+页重绘[。.]?/g, '')
    .replace(/回译文[ \t]*·[ \t]*/g, '')
    .replace(/(第 *\d+ *章)译文/g, '$1')
    .replace(/原书这里指向第\s*\d+\s*章，实际的/g, '')
    .replace(/如原书示例所示，/g, '')
    .replace(/下面保留原书的一次/, '下面是一条')
    .replace(/原书把省略数量写在输出中，本笔记移到图文说明/g, '省略数量写在图文说明里')
    .replace(/原书以 /g, '以 ')
    .replace(/原书示例/g, '示例')
    .replace(/(?:原书|书内)第\s*\d+\s*页(?:的)?/g, '')
    .replace(/（原书输出）/g, '（运行示例）')
    .replace(/本书写作时，/g, '当时，')
    .replace(/本书|本译文/g, '本笔记')
    .replace(/^(?:#+\s*)?(?:原书|译稿)?(?:阅读|定位)[：:]\s*(?:PDF|书内)[^\n]*$/g, '');
}

module.exports = { navigation, mergedNotes, cleanPythonProse };
