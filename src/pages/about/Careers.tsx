import Layout from '../../components/Layout'
import '../../styles/About.css'

type JobCategory = '技术' | '市场'

interface JobOpening {
  id: string
  title: string
  category: JobCategory
  responsibilities: string[]
  requirements: string[]
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'speech-algorithm',
    title: '语音算法工程师',
    category: '技术',
    responsibilities: [
      '负责端侧语音识别（ASR）核心算法的研发、优化与迭代，覆盖唤醒词检测、语音识别、声纹/说话人识别等模块；',
      '面向家电、家居等嵌入式场景，完成模型压缩、量化、推理加速，在 MCU/DSP/NPU 等资源受限平台上实现低延时、低功耗、高准确率的落地；',
      '构建和清洗行业语料数据，设计训练策略与评测体系，持续提升复杂噪声、远场、方言/口音等真实场景下的识别效果；',
      '与产品、工程团队协作，将算法能力封装为可交付的 SDK/API，支撑客户项目的集成与调优；',
      '跟踪语音领域前沿论文与工业界方案，沉淀专利与技术文档，支撑公司知识产权与高新技术企业资质建设。',
    ],
    requirements: [
      '计算机、电子信息、自动化、信号处理等相关专业，硕士及以上学历，2 年以上语音算法相关经验；',
      '扎实的信号处理与深度学习基础，熟悉 ASR 主流框架（Kaldi、ESPnet、WeNet、PaddleSpeech 等）及端到端模型（Conformer、Transformer、CTC 等）；',
      '有端侧/嵌入式语音落地经验，熟悉模型压缩、量化、推理优化，了解 ARM Cortex-M/DSP/NPU 开发者优先；',
      '熟练使用 Python/C++，具备良好的工程能力与数据分析能力；',
      '有家电/家居语音交互、远场识别、噪声抑制、回声消除等项目经验者优先；有专利或核心期刊论文者优先。',
    ],
  },
  {
    id: 'corpus-annotation',
    title: '声学语料标注工程师',
    category: '技术',
    responsibilities: [
      '负责语音识别训练所需的声学语料标注工作，包括转写、音素/词边界对齐、说话人标注、噪声/口音/场景标签标注等；',
      '制定并执行标注规范，对标注数据进行质量检查与一致性校验，持续提升标注准确率与效率；',
      '参与标注工具与流程优化，整理标注问题案例库，反哺数据清洗与算法训练；',
      '管理语料库资产，做好数据分类、版本记录与保密管理，确保数据安全与可追溯；',
      '配合算法团队完成特定场景（家电家居、远场、方言等）的定制语料采集与标注需求。',
    ],
    requirements: [
      '大专及以上学历，语言学、声学、信号处理、数据标注等相关专业优先；',
      '熟悉语音标注流程与工具（如 Praat、ELAN、Label Studio 等），有声学语料标注经验者优先；',
      '中文普通话标准，具备良好的听辨能力与文字转写准确率，细心、耐心、责任心强；',
      '具备规范文档编写能力，能参与制定标注规范与质量校验标准；',
      '有语音识别、语音合成项目数据标注经验，或方言/多口音标注能力者优先。',
    ],
  },
  {
    id: 'sales-engineer',
    title: '销售工程师',
    category: '市场',
    responsibilities: [
      '负责家电、家居行业客户的开拓与维护，完成公司语音识别方案的销售目标；',
      '深入理解客户产品需求，联合技术团队为客户提供定制化解决方案与技术演示，推动项目从需求对接、方案验证到量产落地；',
      '建立并维护客户档案，跟进项目全周期，协调内部资源解决客户问题，提升客户满意度与复购率；',
      '收集行业动态、竞品信息与客户需求反馈，为产品规划与市场策略提供参考；',
      '参与行业展会、客户拜访、商务谈判及合同签署，完成销售漏斗管理与业绩汇报。',
    ],
    requirements: [
      '本科及以上学历，电子、通信、计算机、市场营销等相关专业优先；',
      '3 年以上 B2B 销售经验，有家电、家居、智能硬件或芯片/方案行业客户资源者优先；',
      '具备技术方案型销售能力，能理解语音识别产品原理并向客户清晰传递价值；',
      '优秀的沟通表达、商务谈判与跨部门协调能力，结果导向，抗压能力强；',
      '能适应经常性出差，有独立开发客户并成功签单的案例。',
    ],
  },
  {
    id: 'product-manager',
    title: '产品经理（市场端）',
    category: '市场',
    responsibilities: [
      '开展家电、家居行业市场调研，分析客户痛点、竞品动态与行业趋势，输出市场分析报告，为公司产品规划与差异化定位提供依据；',
      '结合公司端侧语音识别技术优势与市场需求，制定产品路线图，定义产品功能、性能、成本与交付规格，输出 PRD；',
      '负责产品市场传播：策划行业展会、技术白皮书、标杆案例、宣传物料等内容，提炼产品卖点，提升品牌在目标行业的认知度；',
      '配合销售团队参与客户拜访、方案宣讲与技术演示，将市场需求转化为可执行的产品方案，并收集反馈驱动产品迭代；',
      '维护行业协会、合作伙伴、渠道与媒体关系，推动生态合作与市场拓展；',
      '跟踪产品市场表现、客户转化与竞品动向，定期复盘并调整市场策略与产品优先级。',
    ],
    requirements: [
      '本科及以上学历，市场营销、工商管理、电子信息、计算机等相关专业优先；',
      '3 年以上科技 / 智能硬件 / AI 行业产品市场经验，有 B 端方案产品管理或市场推广成功案例；',
      '熟悉家电家居行业生态与竞品格局，对语音识别、端侧 AI 技术有基本理解，能与研发团队高效沟通；',
      '具备优秀的市场分析、文案撰写与演讲表达能力，能独立完成调研报告、白皮书与产品宣讲材料；',
      '结果导向，跨部门协作与推动力强，能适应阶段性出差；',
      '有行业展会策划、技术白皮书撰写、标杆案例打造经验者优先。',
    ],
  },
]

const APPLY_EMAIL = 'support@deeplisten.cn'

const Careers = () => {
  return (
    <Layout>
      <div className="about-careers">
        <header className="page-header">
          <div className="container">
            <h1>加入深聆</h1>
            <p>端侧 AI 语音识别 · 家电家居场景｜发布日期：2026-12-01</p>
          </div>
        </header>

        <section className="careers-intro fade-in-section visible">
          <div className="container">
            <p>
              公司专注于<strong>端侧 AI 语音识别方案</strong>
              ，为家电、家居设备提供唤醒、识别与声源定位等能力，已积累 10
              项软件著作权，正推进国家高新技术企业认定与发明专利申请。现开放以下四个岗位，欢迎有志于语音技术落地的同仁加入。
            </p>
          </div>
        </section>

        <section className="careers-jobs fade-in-section visible">
          <div className="container">
            <div className="jobs-list">
              {JOB_OPENINGS.map((job) => (
                <article key={job.id} id={job.id} className="job-card">
                  <div className="job-card-header">
                    <h2>{job.title}</h2>
                    <span className={`job-tag job-tag-${job.category === '技术' ? 'tech' : 'market'}`}>
                      {job.category}
                    </span>
                  </div>

                  <div className="job-section">
                    <h3>岗位职责</h3>
                    <ol>
                      {job.responsibilities.map((item, index) => (
                        <li key={`r-${job.id}-${index}`}>{item}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="job-section">
                    <h3>岗位要求</h3>
                    <ol>
                      {job.requirements.map((item, index) => (
                        <li key={`q-${job.id}-${index}`}>{item}</li>
                      ))}
                    </ol>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="careers-apply fade-in-section visible">
          <div className="container">
            <div className="careers-apply-content">
              <h2>投递简历</h2>
              <p>
                请将简历发送至邮箱，邮件标题注明「应聘岗位 + 姓名」。我们会尽快与合适的候选人联系。
              </p>
              <a
                href={`mailto:${APPLY_EMAIL}?subject=${encodeURIComponent('应聘深聆科技')}`}
                className="btn btn-primary"
              >
                {APPLY_EMAIL}
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}

export default Careers
