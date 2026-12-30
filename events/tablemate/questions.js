export const rounds = [
  [
    {
      "text": [
        "共享日期库的重构把空值改成报错。评审只剩十分钟，你先看什么？",
        "A shared date library now throws on missing values. With ten minutes left in review, what do you check first?"
      ],
      "options": [
        {
          "text": [
            "在预览环境用一条缺日期的草稿走完保存。",
            "Try saving a draft with no date in the preview app."
          ],
          "role": "alex"
        },
        {
          "text": [
            "标出必须维持现有行为的调用方，看看能否只在新接口报错。",
            "Identify callers that must keep their current behavior and see if only the new API can throw."
          ],
          "role": "leo"
        },
        {
          "text": [
            "弄清这次改动是为了解决哪类误用，值不值得让调用方一起改。",
            "Identify the misuse this change addresses and weigh it against the cost to callers."
          ],
          "role": "lena"
        },
        {
          "text": [
            "和库的接收方确认，本次合并是要求兼容旧调用还是允许破坏性变更。",
            "Confirm whether this merge must preserve old calls or may include a breaking change."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "集成测试在重试时通过，首轮却总在不同位置超时。你先查什么？",
        "Integration tests pass on retry, but first attempts keep timing out in different places. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "确认通过率有没有用重试结果覆盖首轮失败。",
            "Check whether retries overwrite first-attempt failures in the pass rate."
          ],
          "role": "mark"
        },
        {
          "text": [
            "告诉合并队列的使用方，哪些合并要等门禁复核及何时更新。",
            "Tell teams using the merge queue what must wait for a gate review and when they’ll hear more."
          ],
          "role": "derek"
        },
        {
          "text": [
            "在授权范围内关联首轮任务编号和运行器独立记录的资源事件。",
            "Within authorized limits, match first-attempt job IDs to resource events recorded by the runner."
          ],
          "role": "p"
        },
        {
          "text": [
            "在一台空闲运行器上执行正常提交路径，确认现在是否仍会超时。",
            "Run the normal submission path on an idle runner to see if it still times out."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "构建缓存让 CI 明显变快，但原生模块维护者想保留冷构建。你先弄清什么？",
        "A build cache has sped up CI, but native-module maintainers want to keep cold builds. What do you find out first?"
      ],
      "options": [
        {
          "text": [
            "找到能给原生模块单独关闭缓存、又不影响其他任务的位置。",
            "Find where to bypass caching for native modules without affecting other jobs."
          ],
          "role": "leo"
        },
        {
          "text": [
            "对照获准查看的产物构建清单与缓存服务的命中记录。",
            "Compare authorized build manifests with the cache service’s separate hit records."
          ],
          "role": "p"
        },
        {
          "text": [
            "比较维护者排查缓存问题的时间与其他开发者减少的等待时间。",
            "Weigh maintainers’ cache troubleshooting time against other developers’ shorter waits."
          ],
          "role": "lena"
        },
        {
          "text": [
            "把报告按冷启动、热缓存和模块类型拆开重算。",
            "Recalculate reported build times by cold start, warm cache, and module type."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "搜索索引白天积压，夜里追平；团队只能先安排一项工作。你选什么？",
        "The search index falls behind during the day and catches up overnight. The team can take on one task first. What do you choose?"
      ],
      "options": [
        {
          "text": [
            "在授权范围内对齐数据库变更时间和搜索引擎独立记录的写入时间。",
            "Within authorized limits, align database change times with independently recorded search-engine writes."
          ],
          "role": "p"
        },
        {
          "text": [
            "问使用方哪些内容必须即时可搜，哪些可以稍晚出现。",
            "Ask users which content must be searchable immediately and which can wait."
          ],
          "role": "lena"
        },
        {
          "text": [
            "在高峰用合成记录做一次从保存到搜到的计时。",
            "At peak, time a synthetic record from save to appearing in search."
          ],
          "role": "alex"
        },
        {
          "text": [
            "区分已验证和待验证的索引时延，更新使用方可以依赖的时限。",
            "Separate verified from unverified indexing delays and update the timing users can rely on."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "编译器升级后，二进制体积更小，但有人说老机器启动变慢。你先做哪项复查？",
        "A compiler upgrade shrank binaries, but some people report slower startup on older machines. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "在老款支持机型上安装当前产物，从启动计时到可操作。",
            "Install the current build on an older supported model and time it until it’s usable."
          ],
          "role": "alex"
        },
        {
          "text": [
            "用同一台老机器和相同构建参数重跑新旧版本的冷启动。",
            "Rerun cold starts for both versions on the same older machine with matching build flags."
          ],
          "role": "mark"
        },
        {
          "text": [
            "了解经常重启的用户有多少，以及更小的包能帮到谁。",
            "Find out how many users launch frequently and who benefits from the smaller package."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认能否让老机器暂用旧产物，同时保持用户文件兼容。",
            "Check whether older machines can keep the old build without losing file compatibility."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "清理废弃数据库列前，原维护者只够补一条评审备注。你请对方写什么？",
        "Before dropping a deprecated database column, the former maintainer has time for one review note. What do you ask for?"
      ],
      "options": [
        {
          "text": [
            "删除前必须收到谁的确认，以及未确认时如何处理本次发布。",
            "Whose sign-off is required before removal and what happens to the release without it."
          ],
          "role": "derek"
        },
        {
          "text": [
            "过去的列访问记录在哪里、谁能查看以及何时过期。",
            "Where historical column-access records live, who may see them, and when they expire."
          ],
          "role": "p"
        },
        {
          "text": [
            "哪个旧任务仍可能读这一列，以及能否先让它改用兼容视图。",
            "Which legacy job might still read the column and whether it can switch to a compatibility view first."
          ],
          "role": "leo"
        },
        {
          "text": [
            "原先判定「没有读取」用了多长的观测期，是否需要覆盖月末任务再核对。",
            "How long reads were monitored before being ruled out, and whether to recheck during month-end jobs."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "队列消费者的并发配置要从 4 调到 16。只能先加一项预发检查，你加什么？",
        "Queue consumer concurrency is going from 4 to 16. You can add one staging check first. Which one?"
      ],
      "options": [
        {
          "text": [
            "在消息仍在处理时调回 4，确认已领取的任务能正常结束。",
            "Return to 4 with work in flight and confirm claimed jobs can finish."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用合成请求测从入队到结果可见的等待时间。",
            "Measure the wait from enqueue to a visible result using synthetic requests."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核实下游的并发限额，再决定能否承诺本次提速。",
            "Verify the downstream concurrency limit before committing to the speedup."
          ],
          "role": "derek"
        },
        {
          "text": [
            "记下测试消息编号，对照代理投递记录和独立的业务写入结果，便于再查重复处理。",
            "Record test message IDs and compare broker deliveries with independent application writes to make duplicates traceable."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "运行时架构评审在争论是否把缩略图生成拆成独立服务。你先把哪个问题摆上桌？",
        "An architecture review is debating whether to split thumbnail generation into its own service. Which question do you raise first?"
      ],
      "options": [
        {
          "text": [
            "拆分后谁少等，谁多背一项值班？",
            "Who waits less after the split, and who takes on another on-call responsibility?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "拆分前后，上传完成与预览可用各能承诺什么时限？",
            "What timing can we promise for upload completion and preview availability before and after the split?"
          ],
          "role": "derek"
        },
        {
          "text": [
            "支持拆分的压测是否包含高峰时常见的大图？",
            "Did the load test behind the proposal include the large images common at peak?"
          ],
          "role": "mark"
        },
        {
          "text": [
            "能否先拆后台重算，同时让上传接口不依赖新服务上线？",
            "Can we split out background regeneration first without making upload depend on the new service?"
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "文档站换了搜索索引。周报说搜索更快，但读者说原来找得到的页面现在搜不到了。你先做什么？",
        "The docs site switched search indexes. The weekly report says searches are faster, but readers can’t find pages they used to find. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用读者常用的词在当前站点搜一次，看看原来找得到的页面还出不出现。",
            "Try common reader queries on the current site and see whether previously findable pages still turn up."
          ]
        },
        {
          "role": "p",
          "text": [
            "按页面编号对照获准查阅的发布清单和搜索服务单独生成的入库记录。",
            "Match page IDs in approved release manifests against ingestion records generated separately by the search service."
          ]
        },
        {
          "role": "lena",
          "text": [
            "找出失踪页面里对入门或排障最关键的几篇，先恢复读者依赖的内容。",
            "Identify the missing pages people rely on most for onboarding or troubleshooting and prioritize restoring those."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查周报是否只统计有结果的搜索，再按同一口径比较新旧版本。",
            "Check whether the report counts only searches with results, then compare both versions using the same rule."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "移动端想把保存改成自动同步，评审发现用户常在地铁断网。你先做什么？",
        "Mobile is moving to automatic sync, and the review finds that users often lose connectivity on the subway. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "确认未同步的编辑能否落在通用本地草稿里，而不是绑定新同步器。",
            "Check whether unsynced edits can sit in ordinary local drafts rather than depend on the new sync engine."
          ],
          "role": "leo"
        },
        {
          "text": [
            "区分用户更想省掉手动保存，还是更想知道内容何时传完。",
            "Find out whether users value skipping manual saves or knowing when their work has synced."
          ],
          "role": "lena"
        },
        {
          "text": [
            "把离线行为写成一条客户端和服务端都能验收的约定。",
            "Define offline behavior as an acceptance criterion both client and server teams can test."
          ],
          "role": "derek"
        },
        {
          "text": [
            "用普通测试手机离线编辑草稿，强制停止应用，再联网重开，核对草稿最终显示的内容。",
            "Edit a draft offline on a typical test phone, force-stop the app, then reconnect and reopen it to check what the draft actually shows."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "发布按钮已点，包仓库只显示了部分目标平台。第一步你做什么？",
        "The release has been triggered, but only some target platforms appear in the package registry. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "先暂停全平台可用的通知，并告知接收方哪些平台已到货。",
            "Hold the all-platform announcement and tell recipients which builds are available."
          ],
          "role": "derek"
        },
        {
          "text": [
            "在授权范围内记下缺失平台和发布时间，对照发布任务与仓库的接收记录。",
            "Within authorized limits, note the missing platforms and publication time, then compare release jobs with registry receipt records."
          ],
          "role": "p"
        },
        {
          "text": [
            "用下游常用的安装命令请求一个缺失平台的包，确认实际返回。",
            "Use the normal downstream install command for a missing platform and check what comes back."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核查发布页的完成状态是按任务结束算，还是按每个平台收到产物算。",
            "Check whether release completion means the job ended or every platform’s artifact arrived."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新 ORM 把标准报表查询写短了，但少数查询还要手写 SQL。评审先问什么？",
        "A new ORM shortens standard report queries, but a few still need hand-written SQL. What do you ask first in review?"
      ],
      "options": [
        {
          "text": [
            "能否在获准的测试环境用数据库独立采集的执行计划对照 ORM 日志？",
            "Can we compare ORM logs with execution plans collected by the database in an approved test environment?"
          ],
          "role": "p"
        },
        {
          "text": [
            "例行报表少写的代码，是否值得由少数人长期维护两种写法？",
            "Is writing less code for routine reports worth a few people maintaining two query styles?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "评估样本里的联表和数据量，能代表最难维护的报表吗？",
            "Do the joins and data volumes in the evaluation represent the hardest reports to maintain?"
          ],
          "role": "mark"
        },
        {
          "text": [
            "能否只替换数据访问层的一部分，让特殊报表沿用原查询接口？",
            "Can we replace only part of the data access layer and leave specialized reports on their current interface?"
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "译文导入覆盖了几个版本的新文案，编辑组说可以从旧目录恢复。你先做什么？",
        "A translation import overwrote some newer copy, and editors say it can be recovered from an old directory. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "找编辑确认哪些变更是用户必须看到的，把恢复顺序定下来。",
            "Ask editors which changes users need to see and use that to prioritize recovery."
          ],
          "role": "lena"
        },
        {
          "text": [
            "打开实际受影响的语言页面，确认现在哪些提示仍然不对。",
            "Open the affected pages in their respective languages to see which messages are still wrong."
          ],
          "role": "alex"
        },
        {
          "text": [
            "根据已确认的语言版本调整验收范围，给地区团队一个复核点。",
            "Update the acceptance scope to match verified languages and give regional teams a checkpoint."
          ],
          "role": "derek"
        },
        {
          "text": [
            "按权限对照本次导入清单与翻译仓库的版本历史，记录各语种来源。",
            "With authorized access, compare the import manifest with translation repository history and record the source for each language."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "数据写入正从单库改为双写。对账样本一致，但值班发现补写任务变多。你先查什么？",
        "A data service has moved from one database to dual writes. Reconciliation samples match, but on-call sees more repair jobs. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "重算样本时按补写前后分组，看一致性结论是否只在补写后成立。",
            "Split the sample into before and after repair to see if agreement depends on repairs."
          ],
          "role": "mark"
        },
        {
          "text": [
            "弄清双写目前替哪一方保住了什么迁移能力，再看增加的补写工作由谁承担。",
            "Find out what migration capability dual writes currently preserve, who relies on it, and who takes on the extra repair work."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认哪一侧还可作为主写入口，以及关掉双写时待补任务如何收尾。",
            "Confirm which side can remain the primary writer and how pending repairs finish if dual writing stops."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用合成数据分别从读入口查询，测出各自多久能看到修改。",
            "Use synthetic data and time how long each read endpoint takes to show an update."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "打印任务服务的新值班同事只能跟你做一次交接练习。练什么？",
        "The new on-call engineer for a print-job service can do one handoff exercise with you. What do you practice?"
      ],
      "options": [
        {
          "text": [
            "从测试作业追到打印服务器的接收记录，交代哪些字段可以留存。",
            "Trace a test job to the print server’s receipt record and explain which fields may be retained."
          ],
          "role": "p"
        },
        {
          "text": [
            "模拟格式转换服务不可用，验证已有标准格式的任务能否照常投递。",
            "Simulate a converter outage and check that jobs already in the standard format still get delivered."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用一份超长文档复验现行的超时判定，说明当初用的样本。",
            "Retest the timeout rule with an unusually long document and explain the original sample."
          ],
          "role": "mark"
        },
        {
          "text": [
            "模拟一批作业延期，练习按现有服务约定通知接收方。",
            "Simulate a delayed batch and practice notifying recipients under the service agreement."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "SDK 新增批量读取接口，示例能跑。发候选包前你先补哪项检查？",
        "An SDK adds a batch read API, and the example works. What check do you add before the release candidate?"
      ],
      "options": [
        {
          "text": [
            "从空项目装候选包，试一次有部分缺失项的批量读取。",
            "Install the candidate in a blank project and try a batch read with a few missing items."
          ],
          "role": "alex"
        },
        {
          "text": [
            "确认批量接口所需的最低服务端版本，再更新支持清单。",
            "Verify the minimum server version for the batch API and update the support matrix."
          ],
          "role": "derek"
        },
        {
          "text": [
            "为测试请求保留获准的请求编号，对照服务端执行记录和客户端返回。",
            "Retain authorized test request IDs and compare server execution records with client responses."
          ],
          "role": "p"
        },
        {
          "text": [
            "验证只有单条读取的旧服务端仍可由旧接口正常访问。",
            "Verify that older servers with only single-item reads are still reachable through the old interface."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新版命令行工具将改变默认输出格式，脚本作者提议无限期保留两套。你先建议什么？",
        "A CLI update changes the default output format, and script authors want both formats retained indefinitely. What do you propose first?"
      ],
      "options": [
        {
          "text": [
            "为已发布的脚本写明格式兼容期和结束前的通知方式。",
            "Define a compatibility period for published scripts and how users will hear before it ends."
          ],
          "role": "derek"
        },
        {
          "text": [
            "核对采用率统计是否漏了自动任务里的无交互调用。",
            "Check whether adoption counts omit noninteractive calls from automated jobs."
          ],
          "role": "mark"
        },
        {
          "text": [
            "把机器可读格式做成显式、稳定的输出选项，与人类默认输出分开。",
            "Make machine-readable output an explicit, stable option separate from the human-oriented default."
          ],
          "role": "leo"
        },
        {
          "text": [
            "比较长期双维护与给脚本作者一次迁移支持，分别要花谁的时间。",
            "Compare whose time indefinite dual support would take versus offering script authors one migration window."
          ],
          "role": "lena"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队想把 CI 失败提醒从邮件搬到聊天工具，但有些维护者不常登录聊天工具。你先核实什么？",
        "The team wants to move CI failure alerts from email to chat, but some maintainers rarely sign into chat. What do you verify first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "触发一条测试提醒，看接收端实际显示什么，点开能不能直达失败的任务。",
            "Trigger a test alert and check what appears on the receiving side and whether it links to the failed job."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照获准查阅的 CI 发送记录和接收端单独生成的入站记录，区分未发和未到。",
            "Compare authorized CI send logs with independently generated incoming records to separate unsent from undelivered alerts."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问谁要多盯一个工具、谁靠邮件才能及时接手，再判断双入口值不值得保留。",
            "Ask who would have to watch another tool and who relies on email to respond promptly before deciding whether to keep both."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对试点把「成功」算成发出还是收到，以及有没有覆盖不常登录的人。",
            "Check whether the pilot defines success as sent or received, and whether it covered infrequent chat users."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "代码评审中有人建议把三个模块的异常统一成一个返回类型。你先试哪一步？",
        "In review, someone proposes a single error type for three modules. What step do you take first?"
      ],
      "options": [
        {
          "text": [
            "问调用方现在为处理这些异常多写了什么，判断统一能省掉多少工作。",
            "Ask callers what extra handling they write today and what a common type would save."
          ],
          "role": "lena"
        },
        {
          "text": [
            "先和使用方定清哪些现有错误行为必须通过验收。",
            "Agree with consumers on which existing error behaviors must still pass acceptance."
          ],
          "role": "derek"
        },
        {
          "text": [
            "从预览客户端触发一个可重试错误，确认用户仍能看到重试入口。",
            "Trigger a retryable error in the preview client and check that users still get a retry option."
          ],
          "role": "alex"
        },
        {
          "text": [
            "先在一个模块加转换层，让另外两个模块保留接口。",
            "Add a translation layer to one module first and leave the other two interfaces alone."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "夜间归档任务输出「无工作项」，但对象存储一直在增长。你先查什么？",
        "The nightly archive job reports “no work,” yet object storage keeps growing. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "按权限对照计划任务的运行时间和对象存储独立记录的写入时点。",
            "With authorized access, compare scheduler run times with writes recorded separately by object storage."
          ],
          "role": "p"
        },
        {
          "text": [
            "给一个测试对象进入归档流程的条件，下一轮查它是否移到归档层。",
            "Make a test object eligible and check whether the next run moves it to the archive tier."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核对「无工作项」的查询是否排除了续写中的对象。",
            "Check whether the “no work” query excludes objects that are still being appended to."
          ],
          "role": "mark"
        },
        {
          "text": [
            "核实归档延期会影响哪条容量承诺，通知责任方下一次确认时间。",
            "Identify which capacity commitment is at risk and give the owner a time for the next check."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "构建团队想把所有构建器换成同一个基础镜像。评审先追问哪点？",
        "The build team wants one base image for all builders. What do you ask first in review?"
      ],
      "options": [
        {
          "text": [
            "镜像维护省下的人力，是否抵得过团队失去自选工具链的代价？",
            "Do image maintenance savings outweigh the cost to teams that lose control of their toolchains?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "兼容性试验有没有覆盖最老的受支持编译器和非默认架构？",
            "Did compatibility tests include the oldest supported compiler and non-default architectures?"
          ],
          "role": "mark"
        },
        {
          "text": [
            "是否可以按项目切换并保留上一版镜像，而不是一次换掉所有构建器？",
            "Can projects switch individually and keep the previous image instead of moving every builder at once?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "试验后能否用镜像仓库清单和运行器记录独立核对实际用过的镜像版本？",
            "After the trial, can registry manifests and runner records independently verify which image versions actually ran?"
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "协作文档在长编辑会话里偶尔提示冲突，刷新后能继续。此时你先做什么？",
        "A collaborative editor occasionally reports conflicts in long sessions, but refreshing lets users continue. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "用两个测试账号同时编辑，确认刷新后双方的内容是否都还在。",
            "Edit with two test accounts and check whether both sets of edits survive a refresh."
          ],
          "role": "alex"
        },
        {
          "text": [
            "先把已验证能继续编辑的条件写给支持组，并设下一次更新时间。",
            "Tell support the verified conditions for resuming edits and give a next update time."
          ],
          "role": "derek"
        },
        {
          "text": [
            "获准后记下冲突时的版本号与时间，对照独立的修订历史。",
            "With authorization, note revision IDs and times from conflicts and check them against the separate revision history."
          ],
          "role": "p"
        },
        {
          "text": [
            "先找长时间协作的用户，了解冲突和重做给他们造成多少打断。",
            "Ask people who collaborate in long sessions how much conflicts and rework interrupt them."
          ],
          "role": "lena"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新版文件解析器接受的文件更多，但支持团队觉得问题更难解释。你先做什么？",
        "A new file parser accepts more files, but support finds issues harder to explain. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "衡量哪些用户确实因此少返工，以及支持团队多承担多少解释工作。",
            "Weigh how much rework users actually avoid against the extra explanation support must provide."
          ],
          "role": "lena"
        },
        {
          "text": [
            "看看能否保留旧解析器的严格模式，不改变依赖它的批处理。",
            "See whether a legacy strict mode can stay in place without changing batch jobs that rely on it."
          ],
          "role": "leo"
        },
        {
          "text": [
            "从上传页面试两种合法但不常见的格式，看用户收到什么结果。",
            "Try two valid but uncommon formats through the upload page and see what users get back."
          ],
          "role": "alex"
        },
        {
          "text": [
            "重查「接受更多」的样本，区分完整导入和部分字段被忽略。",
            "Recheck the “accepts more” sample and distinguish full imports from imports that drop some fields."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "报表流水线改成增量计算后，每次重跑都看似一致。走查时先补查哪一项？",
        "A reporting pipeline now uses incremental computation, and reruns appear consistent. What do you check first in the walkthrough?"
      ],
      "options": [
        {
          "text": [
            "增量进度丢失时，能否只重建受影响分区而保留历史结果。",
            "Can affected partitions be rebuilt without losing historical results if the incremental checkpoint is lost?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "用一条补录到过去日期的样本复核原有的一致性结论。",
            "Challenge the consistency claim with a sample entered late for an earlier date."
          ],
          "role": "mark"
        },
        {
          "text": [
            "确认迟到数据如何影响月报签发，定清最晚补录时间。",
            "Clarify how late data affects monthly report sign-off and agree on a cutoff."
          ],
          "role": "derek"
        },
        {
          "text": [
            "核对重跑是否都用了同一份中间产物，并标出可独立对照的授权源数据。",
            "Check if all reruns reused one intermediate artifact and identify authorized source data for an independent comparison."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "设计系统更新了下拉菜单组件。合入前在自动快照以外先加一项什么？",
        "A design-system update changes the dropdown component. What do you add beyond snapshot tests before merging?"
      ],
      "options": [
        {
          "text": [
            "确认对旧浏览器的支持范围，再把未验证的组合列为待验收。",
            "Confirm the legacy browser support scope and mark unverified combinations as pending acceptance."
          ],
          "role": "derek"
        },
        {
          "text": [
            "记下测试构建编号，核对获准保留的浏览器焦点记录与服务端收到的表单值。",
            "Note the test build and compare authorized browser focus records with the form values received by the server."
          ],
          "role": "p"
        },
        {
          "text": [
            "先在一个页面替换新版，确保其他页面仍能使用原组件。",
            "Switch one page to the new component first and verify that other pages can keep using the old one."
          ],
          "role": "leo"
        },
        {
          "text": [
            "在实际应用表单里只用键盘选项，检查选中值是否真的提交。",
            "Use only the keyboard in an actual app form and verify that it submits the selected value."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队要把静态检查规则从提示改成拦截，并清理已有告警。你会先提出什么？",
        "The team wants static analysis warnings to block merges while existing findings are cleaned up. What do you propose first?"
      ],
      "options": [
        {
          "text": [
            "核实告警清单是否将生成代码和手写代码混算。",
            "Check whether the findings list mixes generated and handwritten code."
          ],
          "role": "mark"
        },
        {
          "text": [
            "先让新改动走拦截，让现有分支的日常修复继续合并。",
            "Start by gating new changes while allowing routine fixes on existing branches to keep moving."
          ],
          "role": "leo"
        },
        {
          "text": [
            "比较各类告警避免的返工与修复成本，先保留收益最大的规则。",
            "Compare avoided rework with cleanup cost by finding type and prioritize the rules that pay off."
          ],
          "role": "lena"
        },
        {
          "text": [
            "明确各仓库启用拦截的时间和阻断条件，提前通知维护者。",
            "Define when and under what conditions the gate will block each repo and tell maintainers in advance."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队准备停用旧日志检索工具。迁移报告说常用查询都搬好了，夜班同事仍有疑虑。你先查什么？",
        "The team plans to retire a log search tool. The migration report says all common queries were moved, but the night shift has doubts. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用夜班测试账号在新工具跑一条典型排障查询，看能不能看到所需时段。",
            "Run a typical troubleshooting query with a night-shift test account and see whether the needed time window is accessible."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照获准查阅的迁移清单和夜班独立维护的排障记录，找出实际用过却没迁的查询。",
            "Compare the authorized migration inventory with the night shift’s own troubleshooting records to find queries they used that weren’t migrated."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问夜班哪些查询必须能用、哪些只是旧界面的习惯，再决定投入多少维护时间。",
            "Ask which queries the night shift must have and which are merely familiar shortcuts before deciding how much maintenance is worth doing."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看「常用」的采样周期是否覆盖夜班和月末，再按原判据重算覆盖率。",
            "Check whether the sampling period for “common” covers night shifts and month-end, then recalculate coverage using the original rule."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "开发环境初始化新增了一个本地服务。团队在评审安装脚本时，你先做什么？",
        "Developer setup now needs one more local service. What do you do first when reviewing the setup script?"
      ],
      "options": [
        {
          "text": [
            "把受支持环境及一条可验收的初始化终点写清楚。",
            "Write down the supported environments and one verifiable endpoint for setup."
          ],
          "role": "derek"
        },
        {
          "text": [
            "在空白开发环境按文档从克隆仓库走到第一次运行测试。",
            "Follow the docs from cloning to the first test run in a clean dev environment."
          ],
          "role": "alex"
        },
        {
          "text": [
            "找出启动项目所需的最小服务集，给不依赖新服务的任务保留轻量入口。",
            "Identify the minimum services needed and retain a lightweight entry point for tasks that don’t need the new one."
          ],
          "role": "leo"
        },
        {
          "text": [
            "确认实际需要新服务的开发者比例，再决定是默认装还是按需装。",
            "Find out how many developers need the service before choosing default or optional setup."
          ],
          "role": "lena"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "定时评分程序跳过了几个作业，但下游还没报错。你先做什么？",
        "A scheduled scoring program skipped several jobs, but downstream hasn’t reported errors. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "提交一个可追踪的测试作业，确认当前结果能否被下游读取。",
            "Submit a traceable test job and see whether downstream can read its result now."
          ],
          "role": "alex"
        },
        {
          "text": [
            "检查跳过的作业是否被日处理量指标当作完成项。",
            "Check whether the daily processing metric counts skipped jobs as completed."
          ],
          "role": "mark"
        },
        {
          "text": [
            "识别依赖本轮分数的下游批次，说明哪些输出需要等复核。",
            "Identify downstream batches that depend on this run’s scores and say which outputs must wait for verification."
          ],
          "role": "derek"
        },
        {
          "text": [
            "在授权范围内保留跳过的作业编号，对照排程记录与输入到达记录。",
            "Within authorized limits, retain skipped job IDs and compare scheduling records with input arrival records."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "测试团队想把共享测试数据改成每个分支独有的临时数据。你先问什么？",
        "The test team wants to replace shared fixtures with temporary data per branch. What do you ask first?"
      ],
      "options": [
        {
          "text": [
            "比较失败率时，是否控制了测试顺序和分支并发数？",
            "Did the failure-rate comparison control for test order and branch concurrency?"
          ],
          "role": "mark"
        },
        {
          "text": [
            "能否先迁一套测试，保留需要共享参考数据的独立入口？",
            "Can we move one suite first while keeping a separate entry point for tests that need shared reference data?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "能否用独立的测试数据创建记录和运行日志核对误用的数据版本？",
            "Can separate fixture creation records and run logs identify cases where the wrong data version was used?"
          ],
          "role": "p"
        },
        {
          "text": [
            "隔离后减少的互相干扰，能不能抵过各分支维护夹具的额外工作？",
            "Will reduced cross-branch interference outweigh the extra fixture maintenance on each branch?"
          ],
          "role": "lena"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "视频渲染任务小样看着正常，但长视频的输出偶尔缺最后几秒。你先做什么？",
        "Short video renders look fine, but long exports sometimes lose their last few seconds. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "按已验证的时长划清可交付范围，并给编辑团队复测时间。",
            "Limit delivery to verified durations and give editors a retest time."
          ],
          "role": "derek"
        },
        {
          "text": [
            "获准后关联任务编号、时间码和独立媒体探测结果，标出可复查的一例。",
            "With authorization, correlate job IDs, timecodes, and independent media inspection results to identify a case others can recheck."
          ],
          "role": "p"
        },
        {
          "text": [
            "确认哪些项目最依赖长视频输出，以决定优先处理的场景。",
            "Find out which projects depend most on long exports to prioritize a scenario."
          ],
          "role": "lena"
        },
        {
          "text": [
            "在当前发布版导出一条合成长视频，从播放器确认尾帧是否可达。",
            "Export a long synthetic clip in the current release and check in a player that the final frame is reachable."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "分片策略上线后，常见读查询更快，但新增租户仍挤在同一分片。你先查什么？",
        "After a sharding change, common reads are faster, but new tenants still cluster on one shard. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "定位新租户分配模块，确认能否只改分配规则而不迁已有租户。",
            "Locate new-tenant placement and see if it can change without moving existing tenants."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用一份授权的合成负载测当前热分片上新租户的真实读写等待。",
            "Use an approved synthetic workload to measure current read and write waits for new tenants on the hot shard."
          ],
          "role": "alex"
        },
        {
          "text": [
            "按分片和租户年龄重算提速数据，复核汇总里的收益适用于谁。",
            "Recalculate the speedup by shard and tenant age to see who gets the reported benefit."
          ],
          "role": "mark"
        },
        {
          "text": [
            "判断接下来入驻的团队中谁最受影响，再比较重新分配与扩容的代价。",
            "Identify the incoming teams most affected, then compare the costs of reallocation and added capacity."
          ],
          "role": "lena"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "两支团队要共管协议缓冲区定义。分工会只有十分钟，你先确认什么？",
        "Two teams will share ownership of Protocol Buffer definitions. The ownership meeting has ten minutes. What do you confirm first?"
      ],
      "options": [
        {
          "text": [
            "旧兼容性检查用了哪些语言版本和生成器，接手后哪一项须复验。",
            "Which language and generator versions the old checks used and which one needs retesting after handoff."
          ],
          "role": "mark"
        },
        {
          "text": [
            "由谁批准不兼容变更、如何通知受影响调用方以及如何验收。",
            "Who approves breaking changes, how affected callers are notified, and how changes are accepted."
          ],
          "role": "derek"
        },
        {
          "text": [
            "哪儿能查变更提案和获准保留的历史描述符，有问题时怎样定位版本。",
            "Where proposals and authorized historical descriptors live and how to trace a version when something goes wrong."
          ],
          "role": "p"
        },
        {
          "text": [
            "哪些接口要跨团队稳定，哪些内部类型可以保持独立演进。",
            "Which interfaces must stay stable across teams and which internal types may evolve independently."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "服务容器的启动探针改了判定条件。上线说明定稿前，你先做哪项验证？",
        "A service’s container startup probe now checks a different condition. What do you verify before finalizing the release notes?"
      ],
      "options": [
        {
          "text": [
            "保留获准的测试时间轴，对照容器管理器事件和进程实际启动记录。",
            "Keep an authorized test timeline and compare container-manager events with process startup records."
          ],
          "role": "p"
        },
        {
          "text": [
            "在测试环境只改一个实例的探针设置，确认其余实例不受影响。",
            "Change the probe on one staging instance and verify the other instances are unaffected."
          ],
          "role": "leo"
        },
        {
          "text": [
            "在首个实例就绪时从服务入口发合成请求，看第一个请求是否成功。",
            "Send a synthetic request through the service entry point as the first instance becomes ready and see if it succeeds."
          ],
          "role": "alex"
        },
        {
          "text": [
            "对照部署方的重启与就绪要求，标清已验收及尚未覆盖的启动方式。",
            "Check deployment requirements for restarts and readiness, and list tested and untested startup modes."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部 RPC 工具统一了超时默认值，但有长任务和交互式请求两类调用方。建议先谈什么？",
        "An internal RPC tool now uses one default timeout, but it serves both long jobs and interactive requests. What do you raise first?"
      ],
      "options": [
        {
          "text": [
            "能否把长任务切到异步提交与状态查询，同时保持交互路径不变？",
            "Can long jobs move to asynchronous submission and status checks while the interactive path stays unchanged?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "两类调用方各自承担多少等待和重试成本，是否真需要同一个默认值？",
            "How much waiting and retry overhead does each group carry, and do they really need the same default?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "分别写清可承诺的响应时限及超时后的处理责任。",
            "State the response commitment and who owns follow-up after a timeout for each group."
          ],
          "role": "derek"
        },
        {
          "text": [
            "核对设定默认值时使用的时延分布，有没有包含长任务的尾部。",
            "Check whether the latency distribution used to choose the default included the long-job tail."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "代码生成工具通过了团队评测，但新同事说生成的项目在干净环境里跑不起来。你先做什么？",
        "A code generator passed the team’s evaluation, but new hires say its projects don’t run in a clean environment. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "从空白测试环境生成一个项目，从装依赖走到第一次启动，看实际卡在哪。",
            "Generate a project in a clean test environment, go from installing dependencies to the first launch, and see where it gets stuck."
          ]
        },
        {
          "role": "p",
          "text": [
            "将获准查阅的生成批次与测试机单独记录的依赖安装结果对照，看失败前两边各发生了什么。",
            "Match authorized generation batch records to independently recorded dependency installation results to see what happened on each side before the failure."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问哪些团队离不开生成模板、谁一直在替它善后，再决定先修哪种模板。",
            "Ask which teams rely on generated templates and who has to clean up their output before deciding which template to fix first."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对原评测有没有预装依赖、用哪个模板版本，再用同一判据补测干净环境。",
            "Check for preinstalled dependencies and the template version used, then apply the same pass criteria in a clean environment."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "报销网站重新设计了附件上传框。上线评审只剩二十分钟，你先做什么？",
        "An expenses site has redesigned its file uploader. What do you do with the last twenty minutes of the launch review?"
      ],
      "options": [
        {
          "text": [
            "用键盘从选文件走到提交，看看出错后能不能不靠鼠标继续。",
            "Use the keyboard from file selection through submission and see if you can recover from an error without a mouse."
          ],
          "role": "alex"
        },
        {
          "text": [
            "确认切回旧上传框后，已经添加附件的草稿还能继续编辑。",
            "Check that drafts with attachments can still be edited after switching back to the old uploader."
          ],
          "role": "leo"
        },
        {
          "text": [
            "问报销人最需要批量上传还是清楚的错误提示，把剩余时间用在他们更需要的一项上。",
            "Ask claimants whether bulk upload or clearer errors would help more, and spend the remaining time on that."
          ],
          "role": "lena"
        },
        {
          "text": [
            "按键盘、触屏和鼠标列出已验证的操作，跟发布负责人约定哪些能进这次更新。",
            "List what has been verified by keyboard, touchscreen, and mouse, then agree with the release owner on what can ship."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "课程片段的字幕预览正常，但学员下载视频后看不到字幕。你先查哪一项？",
        "Captions look right in a course preview, but learners can’t see them in downloaded videos. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "看「字幕已通过」的报告是否测了下载版，还是只测了网页播放器。",
            "Check whether the caption sign-off covered downloads or just the web player."
          ],
          "role": "mark"
        },
        {
          "text": [
            "告诉授课团队目前哪种观看方式已验证，并给出更新下载指引的时间。",
            "Tell instructors which viewing method is verified and when the download guidance will be updated."
          ],
          "role": "derek"
        },
        {
          "text": [
            "记下课程版本和获准查看的样例，对照字幕交付清单与下载文件清单。",
            "Record the course version and approved sample, then compare the caption delivery list with the inventory of downloaded files."
          ],
          "role": "p"
        },
        {
          "text": [
            "用学员测试账号下载一段，看看打开后字幕菜单里有什么。",
            "Download a clip with a learner test account and see what appears in the caption menu."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "外部团队提议用现成组件替换预约日历，并展示了本地化演示。你先问什么？",
        "An outside team proposes replacing the booking calendar with an off-the-shelf component and shows a localization demo. What do you ask first?"
      ],
      "options": [
        {
          "text": [
            "日历组件要是撤掉，已经约好的日期和时段能否在原页面继续修改？",
            "If we remove the component, can people still change their existing bookings on the original page?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "能否用一份独立的工作日安排表核对演示里的可预约日期？",
            "Can we check the bookable dates in the demo against an independently maintained business calendar?"
          ],
          "role": "p"
        },
        {
          "text": [
            "用户最费劲的是看懂日期、选时段，还是知道当地哪天不营业？",
            "Is the hardest part for users reading dates, picking a time, or knowing about local closures?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "演示用了哪些语言地区组合，有没有测跨月和一周起始日不同的情况？",
            "Which language and region settings did the demo cover, and did it test month changes and different starts to the week?"
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "阿拉伯语结账页的按钮曾挤在一起，今早的截图看上去没问题了。例会前你先看什么？",
        "Buttons on the Arabic checkout page used to crowd together. This morning’s screenshot looks fine. What do you check before stand-up?"
      ],
      "options": [
        {
          "text": [
            "在获准的记录里对照旧截图的页面版本和发布时间，区分更新后变了还是两次打开的不是同一页。",
            "Compare the old screenshot’s page version and the release time in approved records to tell a release change from two different pages."
          ],
          "role": "p"
        },
        {
          "text": [
            "问遇到按钮挤在一起的阿语顾客，是还能付完款，还是不得不换设备或放弃；有阻断的场景先修。",
            "Ask Arabic-speaking shoppers who saw the crowded buttons whether they could still pay, had to switch devices, or gave up. Prioritize cases where checkout was blocked."
          ],
          "role": "lena"
        },
        {
          "text": [
            "用普通手机把字体调大，走到提交，看看付款和返回按钮还是否分得清。",
            "Increase text size on a typical phone and walk through checkout to see if Pay and Back are still distinct."
          ],
          "role": "alex"
        },
        {
          "text": [
            "在发布单上把已复验的屏幕尺寸和仍待验证的尺寸分开，不把一张图算作验收。",
            "Separate rechecked and untested screen sizes on the release ticket instead of treating one screenshot as acceptance."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "账户页加了高对比度主题，团队对改版效果意见不一。你会做哪项复查？",
        "The account page added a high-contrast theme, and the team is split on how well it works. What follow-up would you do?"
      ],
      "options": [
        {
          "text": [
            "在当前版本打开高对比度，从余额页切到明细，看看焦点位置一路是否看得清。",
            "Turn on high contrast in the current version and move from balance to transactions to see if keyboard focus stays visible."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核对先前的可读性测试是否只测正文，再用相同口径补测禁用按钮和提示。",
            "Check whether the earlier readability test covered only body text, then use the same criteria on disabled buttons and notices."
          ],
          "role": "mark"
        },
        {
          "text": [
            "了解低视力用户用的是站内主题还是系统设置，据此决定哪种支持更值得继续投入。",
            "Find out whether users with low vision rely on the site theme or system settings before deciding which support deserves more effort."
          ],
          "role": "lena"
        },
        {
          "text": [
            "检查普通主题更新时，高对比度主题是否仍能独立保留，还是会被新样式覆盖。",
            "Check whether the high-contrast theme can remain intact when the default theme changes or whether new styles override it."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "两位志愿者接手维护西语界面，交接只加一页。你写什么？",
        "Two volunteers are taking over the Spanish interface. You can add one page to the handoff. What goes on it?"
      ],
      "options": [
        {
          "text": [
            "谁复核服务条款和账单用语，哪些页面缺少复核就不能标为西语版已发布。",
            "Who reviews the terms and billing copy, and which pages must not be marked as published in Spanish until that review is done."
          ],
          "role": "derek"
        },
        {
          "text": [
            "原文改动记录与译文评审记录分别在哪、谁能查看，以及保留多久。",
            "Where the original change history and translation review notes are kept, who can read each, and how long each is retained."
          ],
          "role": "p"
        },
        {
          "text": [
            "哪组词条一旦缺失会让用户找不到确认入口，以及如何安全显示原文。",
            "Which missing strings would hide the confirmation step and how to fall back to the original text safely."
          ],
          "role": "leo"
        },
        {
          "text": [
            "术语表在哪个版本定下来的，以及产品改名后要复核哪几个示例。",
            "Which version the glossary was based on and which examples to recheck after the product rename."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "移动端设置页将调整屏幕阅读器朗读顺序。发布前有一次额外测试机会，你测什么？",
        "A mobile settings page is changing the order in which a screen reader reads items. You have time for one extra test before release. What do you test?"
      ],
      "options": [
        {
          "text": [
            "在试用设备上只撤回新的朗读顺序，确认不必回退整版，且仍能用读屏完成一项设置。",
            "On a test phone, roll back only the new reading order and verify that a screen-reader user can still complete a settings task without rolling back the whole release."
          ],
          "role": "leo"
        },
        {
          "text": [
            "从提醒设置切进子菜单再返回，听清焦点现在落回哪个控件。",
            "Enter a notification submenu and return, listening for which control gets focus now."
          ],
          "role": "alex"
        },
        {
          "text": [
            "复查拟列入发布说明的设备和系统版本，确认哪些目前能写进去。",
            "Recheck the devices and OS versions listed in the draft release notes and confirm which ones can be named."
          ],
          "role": "derek"
        },
        {
          "text": [
            "对照测试设备上获准留存的朗读记录与独立写下的预期顺序，注明两者的差异。",
            "Compare an approved speech record from the test device with separately written expected order and note any differences."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "产品只能长期维护一种帮助形式：图文步骤、短视频或交互演示。你的建议从哪开始？",
        "The product can maintain only one help format long term: illustrated steps, short videos, or interactive demos. Where do you start?"
      ],
      "options": [
        {
          "text": [
            "找出谁用哪种形式独立办成了事，谁会因为撤掉一种形式失去帮助。",
            "Find who completed a task independently with each format and who would lose access to help if it went away."
          ],
          "role": "lena"
        },
        {
          "text": [
            "列出现有承诺覆盖了哪些形式，先圈出必须告知客户的变动。",
            "List which formats are covered by current commitments and flag changes customers must hear about."
          ],
          "role": "derek"
        },
        {
          "text": [
            "核对现有成效比较用的是完成任务还是打开页面，别把两种数放在一起。",
            "Check whether the comparison measures completed tasks or page views and avoid mixing the two."
          ],
          "role": "mark"
        },
        {
          "text": [
            "先确认更换帮助形式时，软件内的求助按钮和旧链接都还有能到达的入口。",
            "First check that in-app help buttons and old links would still lead somewhere after the switch."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "工单系统上线自动分类后，看板上的人工转派变少了，夜班却说复杂工单更晚到手。你先看什么？",
        "After ticket routing was automated, the dashboard showed fewer manual transfers, but the night shift says complex tickets arrive later. What do you look at first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在测试环境发一条可能归入多类的工单，计时到接班人能在队列看到它。",
            "Submit a test ticket that could fit multiple categories and time how long it takes to appear in the incoming shift’s queue."
          ]
        },
        {
          "role": "p",
          "text": [
            "按权限对照路由记录和接收队列独立记录的入队事件，区分派错队和派对了但排得晚。",
            "With approved access, compare routing logs and independently recorded queue arrivals to distinguish misrouting from a late arrival in the right queue."
          ]
        },
        {
          "role": "lena",
          "text": [
            "比较白班省下的分拣时间与夜班承担的等待和返工，再决定哪些类别该退出自动分派。",
            "Compare daytime triage time saved with night-shift waiting and rework before deciding which categories should leave automatic routing."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查「转派」是否漏算自动改队列，也查复杂工单是否被汇总均值盖住。",
            "Check whether “transfer” excludes automatic queue changes and whether the average hides complex tickets."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "开源项目想加一个新手反馈模板。讨论快结束了，你想先补哪一项？",
        "An open-source project wants a feedback template for first-time contributors. The discussion is almost over. What do you add first?"
      ],
      "options": [
        {
          "text": [
            "用测试仓库按模板提交一次，看看第一次来的人在哪栏会不知道填什么。",
            "Submit feedback through the template in a test repository and see which field would stump a first-time contributor."
          ],
          "role": "alex"
        },
        {
          "text": [
            "保留一个不用模板也能反馈的入口，避免模板加载不了就无处提问。",
            "Keep a way to submit feedback without the template in case the form doesn’t load."
          ],
          "role": "leo"
        },
        {
          "text": [
            "请维护者指出来回追问最多的一项，只把真正能省沟通的字段设为必填。",
            "Ask maintainers what they most often have to follow up on and require only what saves a round of questions."
          ],
          "role": "lena"
        },
        {
          "text": [
            "把维护者能承诺的回复时间写清楚，不把提交成功写成有人已接手。",
            "State the response time maintainers can commit to without implying that a submission has been picked up."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新人照安装文档做，示例却打不开；自动检查说文档全过了。你先查什么？",
        "A new hire follows the setup guide but can’t open the example. The automated checks all passed. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "看检查只验证了命令能运行，还是也验证了示例真的打开。",
            "Check whether the test merely ran the commands or also verified that the example opened."
          ],
          "role": "mark"
        },
        {
          "text": [
            "核清哪些步骤已验证、哪些要等示例修复，先告诉下批新人何时给复核结果，不先承诺修好日期。",
            "Check which steps are verified and which depend on a working example. Tell the next group when they’ll get a verified update without promising a fix date yet."
          ],
          "role": "derek"
        },
        {
          "text": [
            "记录获准的安装输出和文档版本，对照示例文件自己的发布日期。",
            "Record the approved setup output and guide version, then compare them with the example file’s own publication date."
          ],
          "role": "p"
        },
        {
          "text": [
            "在一台没装过这套工具的测试电脑上从第一步做起，看打不开之前最后一步是什么。",
            "Start from step one on a clean test machine and see which step comes right before the example fails to open."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "一个代码编辑器扩展号称能让团队少写一半重复配置。负责人请你提一个问题，你问什么？",
        "A code editor extension promises to halve repetitive setup work. The team lead asks you for one question. What do you ask?"
      ],
      "options": [
        {
          "text": [
            "卸载扩展以后，普通编辑器还能打开并改动它生成的配置吗？",
            "After uninstalling it, can a standard editor still open and edit the settings it generated?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "能否用一次独立计时的实际设置过程核对扩展给出的节省时间？",
            "Can we check the extension’s reported savings against a real setup timed independently?"
          ],
          "role": "p"
        },
        {
          "text": [
            "省下来的时间是给每周新开项目的人，还是本来就只配置一次的人？",
            "Does it save time for people who start projects weekly or for people who only set up once?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "演示把首次设置和修改已有项目都算进去了，还是只算最快的一种？",
            "Did the demo include both first-time setup and changes to an existing project, or just the fastest case?"
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "开源下载页一度给错了安装包，现在链接好像已经修好。维护者要发公告，你先做什么？",
        "An open-source download page briefly offered the wrong installer. The links appear fixed, and maintainers are preparing a notice. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "记录已获准保留的错误文件名和时间，对照发布清单，区分指错链接还是放错文件。",
            "Record the approved filename and time, and compare with the release inventory to distinguish a wrong link from a wrong upload."
          ],
          "role": "p"
        },
        {
          "text": [
            "看误下载的人最需要重新安装还是只要更换文件，把公告主要篇幅留给最有用的补救。",
            "Find out whether affected users need to reinstall or just replace a file, and lead the notice with the most useful remedy."
          ],
          "role": "lena"
        },
        {
          "text": [
            "从项目首页按用户路径下载一次，看看每种系统现在拿到什么文件。",
            "Start at the project homepage and see which file each operating system gets now."
          ],
          "role": "alex"
        },
        {
          "text": [
            "公告只承诺已复验的下载入口，其他入口给出下次核对时间。",
            "Promise only the download links that have been rechecked and give a time for reviewing the others."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "工具改成自动排版，版本评审会上却发现改动更难看懂了。你先做哪项复查？",
        "A tool now formats files automatically, but changes seem harder to read in version review. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "请一位没参加改动的同事打开当前评审页，看看能不能指出哪一行真改了行为。",
            "Ask someone who wasn’t involved to open the current review and identify the line that actually changes behavior."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核对「评审变快」的试用结论是否只来自小改动，再用一个跨多文件的改动复测。",
            "Check whether the “faster reviews” finding came only from small edits, then retest a change spanning several files."
          ],
          "role": "mark"
        },
        {
          "text": [
            "比较作者少做的排版和评审人多花的时间，再决定保留哪些默认设置。",
            "Weigh the work authors save against the extra review time before deciding which defaults to keep."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认可以先只在新文件上用自动排版，老文件的修改仍能照常评审。",
            "Check that automatic formatting can apply to new files only while existing files can still be reviewed as before."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "开源工具的维护者换班，发布流程只能再留一张交接卡。你放什么？",
        "An open-source tool is changing maintainers. There’s room for one more release handoff card. What do you put on it?"
      ],
      "options": [
        {
          "text": [
            "各平台安装包由谁确认、缺哪项检查就不能宣布发布。",
            "Who verifies the installers for each platform and which missing checks block the announcement."
          ],
          "role": "derek"
        },
        {
          "text": [
            "构建结果和单独的安装检查记录分别在哪，获准的接班人能查到何时。",
            "Where build results and separate installer checks live, and how long authorized incoming maintainers can access them."
          ],
          "role": "p"
        },
        {
          "text": [
            "发布服务停了怎样让用户继续拿到上一版，以及谁维护备用入口。",
            "How users can still get the previous version if the release service goes down, and who maintains that fallback."
          ],
          "role": "leo"
        },
        {
          "text": [
            "上次安装通过测的是什么系统版本，升级构建工具后该先重查哪项。",
            "Which OS versions passed last time and what to recheck first after upgrading the build tool."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队把新人指引做成交互教程，只来得及在迎新前再测一次。你怎么用这次机会？",
        "The team turned its new-hire guide into an interactive tutorial. There’s time for one more test before orientation. How do you use it?"
      ],
      "options": [
        {
          "text": [
            "关掉交互教程，检查纸面指引能否接住做到一半的人。",
            "Turn off the tutorial and check whether the written guide can pick up where someone left off."
          ],
          "role": "leo"
        },
        {
          "text": [
            "请没看过教程的人从邮件链接开始，看能否不求助就完成第一个练习。",
            "Ask someone who hasn’t seen it to start at the email link and see if they can finish the first exercise without help."
          ],
          "role": "alex"
        },
        {
          "text": [
            "验证教程末尾写着当天必须交的练习是否真的能提交，再定迎新安排。",
            "Verify that the exercises marked due that day can actually be submitted before finalizing orientation."
          ],
          "role": "derek"
        },
        {
          "text": [
            "让观察员独立记下练习完成的时点，再和教程的完成记录核对。",
            "Have an observer note completion times independently, then compare them with the tutorial’s completion records."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "旧代码示例库每月还要维护，但新教程已有自己的示例。你先写哪条处置建议？",
        "The old code sample library still needs monthly maintenance, but the new tutorials have samples of their own. What’s your first recommendation?"
      ],
      "options": [
        {
          "text": [
            "找出旧库里仍在帮人解决问题的例子，先迁它们，再考虑停掉其余维护。",
            "Find the old samples that still solve problems people have, move those first, then consider retiring the rest."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认给培训伙伴承诺维护到哪天，提早约定换链接和验收的日期。",
            "Confirm support dates promised to training partners and agree early on when to replace and verify links."
          ],
          "role": "derek"
        },
        {
          "text": [
            "核对旧库的访问量有多少来自真正读者，多少是自动检查链接。",
            "Check how much of the old library’s traffic comes from readers rather than automatic link checks."
          ],
          "role": "mark"
        },
        {
          "text": [
            "为已引用的示例留稳定地址，并确认有人用旧工具时仍有可下载的版本。",
            "Keep stable addresses for cited samples and confirm that users of older tools can still download a usable version."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "恢复演练报告写着「备份已恢复」。项目组关心的是上周的协作文档还能不能接着编辑。你先补查什么？",
        "A recovery drill says the backup was restored. Project teams want to know whether they can resume editing last week’s shared documents. What do you check?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用普通测试成员账号打开恢复后的文档并改一行，再看第二个账号能否收到修改。",
            "Open a restored document with a standard test member account, edit one line, and see whether a second account receives the change."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照获准查看的备份清单和恢复端独立生成的版本记录，查是否恢复到错误版本。",
            "Compare approved backup manifests with independently generated version records at the destination to detect stale restores."
          ]
        },
        {
          "role": "lena",
          "text": [
            "区分谁必须马上恢复共同编辑、谁只需读旧档，再分配恢复资源。",
            "Find which teams need collaborative editing now and which only need read access before allocating recovery effort."
          ]
        },
        {
          "role": "mark",
          "text": [
            "审报告里的「已恢复」是指有文件、能打开，还是改动能同步。",
            "Check whether “restored” in the report means the file is present, can be opened, or can sync edits."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "会议系统将把预约同步到共享日历。试点开始前，你先做哪一步？",
        "A meeting tool is about to sync bookings to a shared calendar. What do you do first before the pilot starts?"
      ],
      "options": [
        {
          "text": [
            "用普通参与者账号接受再改期，看看两边当前显示的是否是同一个时段。",
            "Accept and reschedule with a normal attendee account and see if both tools now show the same time."
          ],
          "role": "alex"
        },
        {
          "text": [
            "确认停掉同步时，已约好的会议仍可在原系统修改，不会留下重复邀请。",
            "Confirm that if sync is disabled, existing meetings can still be changed in the original tool without leaving duplicate invitations."
          ],
          "role": "leo"
        },
        {
          "text": [
            "问协调员最常漏的是改期还是取消通知，把试点限在最值得解决的场景。",
            "Ask coordinators whether reschedules or cancellations are most often missed, and focus the pilot on the bigger need."
          ],
          "role": "lena"
        },
        {
          "text": [
            "和试点团队约定清楚：这轮哪些日历和预约类型可用，哪些暂不承诺。",
            "Agree with the pilot team on which calendars and booking types are in scope and which aren’t promised yet."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "报销软件说发票已传给财务，财务收件箱却没有。你先处理什么？",
        "The expenses app says an invoice was sent to Finance, but Finance can’t find it. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "查清「已发送」的定义是已排队、已传输，还是对方已收下。",
            "Find out whether “sent” means queued, transferred, or accepted by the receiving system."
          ],
          "role": "mark"
        },
        {
          "text": [
            "告诉报销人会在什么时间确认是否需重交，先别让同一张票走两遍。",
            "Tell the claimant when you’ll confirm whether to resubmit, so the invoice doesn’t go through twice."
          ],
          "role": "derek"
        },
        {
          "text": [
            "按权限记下单号和时点，分别核对报销系统的发送记录和财务的入件清单。",
            "Record the reference number and time where authorized, and compare the sender’s log with Finance’s own intake record."
          ],
          "role": "p"
        },
        {
          "text": [
            "提交一张测试发票，看看财务普通账号现在能否在待处理列表里找到它。",
            "Submit a test invoice and see whether a regular Finance account can find it in the pending list now."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "文件工具要接入新的电子签署服务。厂商演示很顺利，你先追问什么？",
        "A document tool will integrate with a new signing service. The vendor demo went smoothly. What do you ask first?"
      ],
      "options": [
        {
          "text": [
            "停用新服务后，已签完的文件和未办完的草稿能不能分开取出继续处理？",
            "If we disable the new service, can we retrieve signed files and unfinished drafts separately and keep working?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "是否有独立的收件回执，可以核对厂商展示的签署完成时间？",
            "Is there an independent receipt that can corroborate the signing completion time in the demo?"
          ],
          "role": "p"
        },
        {
          "text": [
            "现有流程最耽误人的是等签字还是找回签好的文件，新工具解决了哪一个？",
            "Is the bigger delay waiting for signatures or finding signed documents, and which problem does the new tool solve?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "演示的签完用时包括多人依次签和被退回修改的文件吗？",
            "Did the demo’s timing include sequential signers and documents sent back for edits?"
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "仓储系统的库存数字昨晚和网店对不上，今早又一致了。开店前你先看哪项？",
        "Last night warehouse and storefront stock counts disagreed. This morning they match. What do you check before the store opens?"
      ],
      "options": [
        {
          "text": [
            "按权限对照分开记录的仓库盘点和网店更新时间，弄清差异从哪段时间开始。",
            "Compare separately recorded stock counts and storefront update times where authorized to see when the gap began."
          ],
          "role": "p"
        },
        {
          "text": [
            "问店员哪些常卖商品最可能受影响，把今天的人工核对集中在那里。",
            "Ask store staff which popular items are most likely affected and concentrate manual checks there today."
          ],
          "role": "lena"
        },
        {
          "text": [
            "从测试店下一笔只剩一件的订单，看两边现在是否都会扣库存。",
            "Order an item with one unit left in the test store and see whether both systems now deduct it."
          ],
          "role": "alex"
        },
        {
          "text": [
            "告诉门店哪些商品可照常接单，哪些要等核实数量后再恢复。",
            "Tell the store which items it can sell normally and which must wait for quantities to be confirmed."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服开了从聊天一键建工单。操作省了一步，但接手人常问同一个问题。你先做哪项检查？",
        "Support can now turn chats into tickets in one click. It saves a step, but the next person often asks the same question. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "建一条测试工单，换到接手人的页面看实际传过去了哪些信息。",
            "Create a test ticket and switch to the receiving view to see which information actually made it across."
          ],
          "role": "alex"
        },
        {
          "text": [
            "检查「节省一分钟」的计时是否到工单创建就停了，还是算了接手补问。",
            "Check whether the “one minute saved” timer stopped at ticket creation or included follow-up questions."
          ],
          "role": "mark"
        },
        {
          "text": [
            "问两个班次哪种重复工作更占时间：手动整理对话，还是接手时再问一遍。",
            "Ask both shifts which takes more time: summarizing chats by hand or asking the same question again at handoff."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认关掉自动建单后，人工入口仍能带上对话编号供接手人查找。",
            "Check that manual ticket creation can still carry the conversation reference if the automation is turned off."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "系统更换了表单和通讯录的连接方式，要交给下一班维护。你加哪条交接说明？",
        "A new connection between a form and an address book is being handed over to the next maintenance shift. What do you add to the handoff?"
      ],
      "options": [
        {
          "text": [
            "谁确认新提交和改地址都通过，漏掉哪项就不能对外说切换完成。",
            "Who verifies both new entries and address changes, and which missing check blocks an announcement that the switch is done."
          ],
          "role": "derek"
        },
        {
          "text": [
            "申请记录和通讯录变动记录各自的查看位置、权限和保留期限。",
            "Where the form submissions and address book change records live, who can access each, and how long each is kept."
          ],
          "role": "p"
        },
        {
          "text": [
            "连接中断时，如何暂存新提交，并在恢复后按原顺序补入。",
            "How to queue new submissions during an outage and add them in their original order after recovery."
          ],
          "role": "leo"
        },
        {
          "text": [
            "旧同步时延在哪种提交量下测得，换连接后要在哪个时段重测。",
            "What submission volume the old sync timings assumed and when to measure again after the switch."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "合作伙伴把客户资料导入新平台，验收前还有一次额外测试。你试什么？",
        "A partner is bringing customer records into a new platform. There’s one extra test before acceptance. What do you try?"
      ],
      "options": [
        {
          "text": [
            "用测试资料演练撤销一批导入，确认不会把原有联系人一并删掉。",
            "Rehearse reversing one import batch with test data and check that existing contacts aren’t removed with it."
          ],
          "role": "leo"
        },
        {
          "text": [
            "让客服用通常的查找方式打开一条测试资料，看姓名和电话现在是否都好找。",
            "Have support look up a test profile the usual way and see if both its name and number are easy to find now."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核实可导入的字段和重复资料处理方式，确认这些是否达到合作方的验收范围。",
            "Verify the supported fields and duplicate handling against what the partner agreed to accept."
          ],
          "role": "derek"
        },
        {
          "text": [
            "对照事先独立写下的测试资料清单和导入结果，记下有哪条对不上。",
            "Compare the import against an independently prepared test inventory and note any mismatches."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "在线商店要在月底停用一个把订单转进会计软件的插件。你的首要建议是什么？",
        "An online store will retire a plugin that sends its orders to accounting at the end of the month. What’s your first recommendation?"
      ],
      "options": [
        {
          "text": [
            "问会计真正依赖的是实时同步还是每天一份可核对的订单表，别原样重造。",
            "Ask whether accounting relies on immediate sync or just a daily order list it can reconcile, rather than rebuilding the plugin feature for feature."
          ],
          "role": "lena"
        },
        {
          "text": [
            "把月底结账涉及的订单范围和数据交接日先跟会计确认，向门店说明变更。",
            "Confirm which orders month-end closing needs and when data will transfer, then let the store know what’s changing."
          ],
          "role": "derek"
        },
        {
          "text": [
            "确认「手工导出能替代」的测算是否包含退款和分批发货。",
            "Check whether the estimate for a manual export includes refunds and split shipments."
          ],
          "role": "mark"
        },
        {
          "text": [
            "留一条不用插件也能把已完成订单交给会计的路径，并用旧账试接一次。",
            "Keep a way to send completed orders without the plugin and try it against an earlier accounting period."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "产品把工作区访问申请改成自助。团队说处理更快，支持却收到更多「找不到入口」的咨询。你先做什么？",
        "Workspace access requests became self-service. The team says processing is faster, but support gets more reports that the form can’t be found. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用没有工作区权限的测试账号从首页走一遍，看看能不能找到入口并提交。",
            "Start from the home page with a test account that lacks workspace access and try to find and submit the form."
          ]
        },
        {
          "role": "p",
          "text": [
            "按权限对照独立采集的匿名咨询分类和入口发布记录，查反馈从哪次改动开始增加。",
            "With approved access, compare independently collected anonymous support categories with entry-point release records to see when reports increased."
          ]
        },
        {
          "role": "lena",
          "text": [
            "查谁能自助、谁仍得找人代办，再决定先改入口还是保留协助渠道。",
            "Find who can apply independently and who still needs help before deciding whether to fix the entry point or keep assisted access."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核查「处理时长」是不是从提交成功才开始计，把找不到入口的人排除掉了。",
            "Check whether processing time starts only after submission and excludes people who never found the form."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "软件的「账号恢复」页换了措辞，准备给更多人开放。最后一刻你选哪项工作？",
        "An account recovery page has new wording and is about to reach more users. What last-minute work do you choose?"
      ],
      "options": [
        {
          "text": [
            "从登录页用测试账号走完恢复流程，看看现在是否能照提示回到原任务。",
            "Start from sign-in with a test account and see whether the current instructions get you back to the task you were doing."
          ],
          "role": "alex"
        },
        {
          "text": [
            "确认新版说明撤下时，没做完恢复的人还能按原指引走下去。",
            "Confirm that anyone partway through recovery can continue with the old instructions if the new wording is pulled."
          ],
          "role": "leo"
        },
        {
          "text": [
            "问客服用户最常弄混哪两个选择，把修改集中在消除这处误解上。",
            "Ask support which two choices users confuse most and focus the wording change on that point."
          ],
          "role": "lena"
        },
        {
          "text": [
            "按已验证的账户类型圈定开放范围，并明确其余账号何时再评估。",
            "Limit the rollout to verified account types and set a review time for the rest."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "帮助中心统计说在线看完教程的人更多了，但电话里说「找不到下一步」的人也多了。你先查什么？",
        "Help center analytics say more people finish the online guide, but more callers say they can’t find the next step. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "核对教程的「完成」是滚到底还是点到下一页，确认改版前后口径一致。",
            "Check whether “complete” means reaching the bottom or opening the next page, and whether that definition changed."
          ],
          "role": "mark"
        },
        {
          "text": [
            "先发给电话客服一条今天已核实的指引，约定何时可以给出更新。",
            "Give phone agents one verified instruction for today and agree on when they can expect an update."
          ],
          "role": "derek"
        },
        {
          "text": [
            "在获准范围内，按时段对照匿名电话分类和独立的教程发布记录，不记来电人信息。",
            "Where authorized, compare anonymized call categories with the separate guide release history by time, without recording caller details."
          ],
          "role": "p"
        },
        {
          "text": [
            "用手机从搜索结果打开教程，看看今天按说明走到哪一步会没下文。",
            "Open the guide from search on a phone and see where the current instructions leave you with no next step."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队在试用新的软件运行监控，供应商说告警少了四成。你只问一个问题，会问什么？",
        "A team is trying new software monitoring. The vendor says alerts are down 40%. If you could ask one question, what would it be?"
      ],
      "options": [
        {
          "text": [
            "停掉新工具时，值班的人还能通过自己已有的渠道发现并处理故障吗？",
            "If the new tool is turned off, can on-call staff still find and handle incidents through their existing channels?"
          ],
          "role": "leo"
        },
        {
          "text": [
            "能否用独立的客服故障记录核对，看看告警少的时候实际报告是否也少了？",
            "Can we compare against a separate support incident record to see whether user reports fell along with alerts?"
          ],
          "role": "p"
        },
        {
          "text": [
            "少的是值班人员每天要处理的干扰，还是另一个团队其实还需要的提醒？",
            "Did we eliminate interruptions for on-call staff or alerts another team still needs?"
          ],
          "role": "lena"
        },
        {
          "text": [
            "新旧对比用了同样的服务范围和去重方法吗？",
            "Did the old and new counts cover the same services and use the same rules for counting repeat alerts?"
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "手机通知下午突然积压，面板现在显示队列已清空。收班前你优先做什么？",
        "Mobile notifications backed up this afternoon. The dashboard now shows an empty queue. What do you prioritize before handing over?"
      ],
      "options": [
        {
          "text": [
            "把获准保留的队列处理时间与测试手机单独记下的到达时间对照，区分送达和丢弃。",
            "Compare the approved queue processing times with independently recorded arrival times from test phones to distinguish delivery from dropping."
          ],
          "role": "p"
        },
        {
          "text": [
            "问客服哪些延迟通知过时后会误导人，先处理那些类型。",
            "Ask support which delayed notices would mislead people once stale and address those first."
          ],
          "role": "lena"
        },
        {
          "text": [
            "在测试手机上触发一条通知，看看现在是否准时到达、点进去是否还能打开对应页面。",
            "Trigger a notice on a test phone and see if it arrives on time and still opens the right page."
          ],
          "role": "alex"
        },
        {
          "text": [
            "交班时只确认已验证送达的通知类型，给未核实的部分留复核时间。",
            "At handoff, confirm only the notification types with verified delivery and set a time to check the rest."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "搜索结果页新增了「只看可下载」的筛选，但有人说找到资料更慢了。你做哪项复查？",
        "Search results now have a “downloadable only” filter, but some people say finding a file takes longer. What follow-up do you do?"
      ],
      "options": [
        {
          "text": [
            "用常见搜索词试着下载一份，看看当前筛选在哪里把人带进空结果。",
            "Try downloading a file using a common search term and see where the current filter takes someone to an empty result."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核对「更快」的结论有没有把授权后才能下载的资料算进样本。",
            "Check whether the finding that search got faster included files that require approval to download."
          ],
          "role": "mark"
        },
        {
          "text": [
            "区分常找现成资料和不得不找指定资料的用户，再决定筛选项是否该默认开启。",
            "Distinguish users looking for any usable file from those who need a specific one before deciding whether the filter should be on by default."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认关闭筛选后，用户收藏的旧搜索链接还能打开相同的查询。",
            "Check that bookmarks still open the same searches after the filter is off."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "夜班支持将接手监看文件导出。交接有一格空白，你填什么？",
        "Night support is taking over monitoring for file exports. There is one blank box on the handoff sheet. What do you put there?"
      ],
      "options": [
        {
          "text": [
            "哪些卡住的导出必须在本班处理，什么时候要改对客户说的交付时间。",
            "Which stuck exports need action this shift and when to revise a delivery time given to a customer."
          ],
          "role": "derek"
        },
        {
          "text": [
            "导出任务记录和独立的文件生成记录各在哪，接班人有权查到多久以前。",
            "Where the export job record and the separate file creation record live, and how far back incoming staff can look."
          ],
          "role": "p"
        },
        {
          "text": [
            "自动导出停了，如何用备用方式继续处理紧急请求并避免重复产出。",
            "How to use the fallback for urgent requests without creating duplicate files if automatic export stops."
          ],
          "role": "leo"
        },
        {
          "text": [
            "旧的超时门槛用的文件有多大，今天的文件大小下是否还该用这个门槛。",
            "What file sizes the old timeout threshold assumed and whether it still fits today’s files."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服工具添加了跨班提醒。周末排班开始前还能演练一次，你选什么？",
        "The support tool adds reminders between shifts. You can rehearse once before weekend staffing starts. What do you choose?"
      ],
      "options": [
        {
          "text": [
            "暂停自动提醒，看下一班能否通过待办视图接住尚未回复的请求。",
            "Pause automated reminders and see whether the next shift can pick up unanswered requests from the task view."
          ],
          "role": "leo"
        },
        {
          "text": [
            "交接一笔测试请求，问实际值班的人何时看到了提醒、能否点到原请求。",
            "Hand off a test request and ask the person on duty when the reminder appeared and whether it opened the original request."
          ],
          "role": "alex"
        },
        {
          "text": [
            "照周末响应要求跑一笔紧急测试，确认可承诺的提醒速度和接手人。",
            "Run one urgent test against weekend response requirements to confirm the reminder timing you can promise and who will take over."
          ],
          "role": "derek"
        },
        {
          "text": [
            "对照工具的提醒发送记录和接班人独立记下的到达时点，标清未能核实的时段。",
            "Compare the tool’s send log with receipt times independently noted by incoming staff and mark any periods you couldn’t verify."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "公司要缩减软件运行看板，现有几十张图。你的建议首页放什么？",
        "The company is trimming its software dashboards, which have dozens of charts. What goes on the first page of your recommendation?"
      ],
      "options": [
        {
          "text": [
            "列明哪些图真的帮助负责人做决定，撤掉哪些只会让人换个地方抄数。",
            "List which charts help owners make decisions and which cuts would just make people fetch the same numbers elsewhere."
          ],
          "role": "lena"
        },
        {
          "text": [
            "标出哪些图支撑对外服务承诺，以及停用前需要谁同意什么替代方案。",
            "Identify the charts behind external service commitments and who must approve their replacements before removal."
          ],
          "role": "derek"
        },
        {
          "text": [
            "核对长得相似的图统计的是同一种失败，还是不能混为一谈的事件。",
            "Check whether similar-looking charts count the same failures or separate events that shouldn’t be combined."
          ],
          "role": "mark"
        },
        {
          "text": [
            "保留从故障提示查到对应服务的最短路径，确保拆掉大看板后还能用。",
            "Keep the shortest path from an incident alert to the affected service and make sure it survives removal of the larger dashboard."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "移动端压缩图片后上传平均更快了，但财务说有些票据上的小字看不清。你先做什么？",
        "Mobile image compression made uploads faster on average, but Finance says small print on some receipts is unreadable. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "上传一张合成票据，从财务测试账号打开，确认必填字段实际能不能辨认。",
            "Upload a synthetic receipt, open it with a Finance test account, and see whether the required fields are readable."
          ]
        },
        {
          "role": "p",
          "text": [
            "按同一测试编号对照获准保存的合成原图、处理产物和接收方单独标注的模糊区域，追查细节在哪一步丢失。",
            "Match an approved synthetic original and processed image to regions independently marked unreadable by the receiving team, using the same test ID to trace where detail was lost."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问现场和财务分别被慢上传还是返工拖得更多，再决定哪些票据值得保留高画质。",
            "Ask field staff and Finance whether slow uploads or rework cost them more, then decide which receipts justify higher image quality."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对提速试验是否分网络和图片大小，以及小字可读是否列进通过条件。",
            "Check whether the speed test covered different networks and image sizes, and whether readable small print was a pass criterion."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "IDE 的 AI 补全开始试用，团队只剩一小时验证。你先测什么？",
        "The team has one hour left to evaluate AI autocomplete in the IDE. What do you test first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "找一位试用者做一次小改动，看补全有没有打断原来的工作。",
            "Watch a pilot user make a small change and see whether autocomplete disrupts the workflow."
          ]
        },
        {
          "role": "leo",
          "text": [
            "验证关闭补全后，编辑器和原来的插件仍能照常用。",
            "Verify that disabling autocomplete leaves the editor and existing extensions working."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问谁最常写重复代码，把试用时间留给最可能受益的任务。",
            "Find who writes repetitive code most often and use the trial on the tasks most likely to benefit."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和维护者约定在什么语言、任务和权限范围内才算试用通过。",
            "Agree with maintainers on the languages, tasks, and permissions that define a passing pilot."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "企业搜索的 AI 回答列出了引用，点进去却不是答案所在的那一页。你先做什么？",
        "An AI answer in enterprise search cites a source, but the link lands on the wrong page. What do you do first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "核对引用准确率是否只查了文档名、没查页码。",
            "Check whether citation accuracy was measured at the document level rather than the page level."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先和支持同事确认哪些回答还能放心转给用户。",
            "Agree with Support on which answers can still be passed along to users."
          ]
        },
        {
          "role": "p",
          "text": [
            "保存获准保留的例子，对照回答记录与索引里的页定位。",
            "Retain an approved example and compare the answer record with the index’s page location."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用普通账号搜一次同一句话，实测链接落到哪里。",
            "Run the same query as a regular user and see where the link actually lands."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "图片审核服务的供应商要停掉旧版模型，给了两周试用新版。你先问哪件事？",
        "An image-review vendor is sunsetting its old model and offering a two-week trial of the replacement. What do you ask first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "新版不可用时，待审核图片能不能暂时转到原有人工流程？",
            "Can pending images be sent through the existing manual workflow if the new model is unavailable?"
          ]
        },
        {
          "role": "p",
          "text": [
            "除了供应商报告，有没有独立人工复核过同一批结果？",
            "Has an independent human reviewer checked the same results outside the vendor’s report?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "人工审核最缺的是速度，还是少误拦小语种图片？",
            "What would help reviewers more: speed, or fewer false flags on images in underrepresented languages?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "新版报告的样本和阈值与旧版是否用同一口径？",
            "Do the old and new reports use the same sample criteria and thresholds?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "一个 AI 生成的测试昨天还失败，今天没改代码却通过了。你先做什么？",
        "An AI-generated test failed yesterday and passes today without a code change. What do you do first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "比对两次运行的输入、依赖版本和独立的构建记录。",
            "Compare inputs, dependency versions, and separate build records across the two runs."
          ]
        },
        {
          "role": "lena",
          "text": [
            "先问这条测试在挡哪类问题，再决定花多少时间查。",
            "Find out what this test protects against before deciding how much investigation it deserves."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在当前环境把它依赖的用户步骤实际走一遍。",
            "Try the user workflow it exercises in the current environment."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先告诉评审这条测试不算已稳定通过，约好何时更新。",
            "Tell reviewers this is not a stable pass and agree on when to update them."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "代码助手让 PR 上的评论变少了，但维护人员发现评审花的时间更长。你先查什么？",
        "A coding assistant cut PR comments, but maintainers say reviews take longer. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "陪一位评审走完当前 PR，看看时间现在花在什么地方。",
            "Sit with a reviewer through a live PR and see what takes time now."
          ]
        },
        {
          "role": "mark",
          "text": [
            "把评论条数、阅读时间和合并时间的统计口径摆到一起。",
            "Compare definitions for comment count, reading time, and time to merge."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问写代码和接手维护的人，各自省了什么、又多做了什么。",
            "Ask authors and maintainers what work got easier and what was shifted to them."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找出助手在哪一步插入流程，看能不能只关那一环。",
            "Locate where the assistant enters the workflow and see whether that one step can be disabled."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "模型评测脚本要交给下一个时区的同事，来不及补全手册。你先补哪部分？",
        "A model-evaluation script is moving to a colleague in another time zone. There’s no time to finish the handbook. What do you add first?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "写清交班前哪些分数可发布，失败时由谁通知。",
            "Specify which results can be published at handoff and who sends failure updates."
          ]
        },
        {
          "role": "p",
          "text": [
            "给出获准访问的原始评分和独立复核记录的位置。",
            "Point the authorized incoming colleague to the original scores and the records produced by a separate review."
          ]
        },
        {
          "role": "leo",
          "text": [
            "画出输入、运行器、评分器的依赖和离线替代方案。",
            "Map inputs, runner, and scorer, including an offline fallback."
          ]
        },
        {
          "role": "mark",
          "text": [
            "标注旧分数的模型、样本版本，以及改动后要重跑哪项。",
            "Log the model and sample versions behind old scores and what to rerun after a change."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "语音转写工具要加专业词表，演示前只够再试一次。你试哪一步？",
        "A speech-to-text tool is adding a specialist glossary. There’s time for one more check before the demo. What do you test?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "试一次词表加载失败，确认还能用普通转写。",
            "See whether plain transcription still works if the glossary fails to load."
          ]
        },
        {
          "role": "alex",
          "text": [
            "新录一段行业对话，实际听写一次，不拿旧样片。",
            "Transcribe a fresh domain-specific clip rather than replaying an old demo sample."
          ]
        },
        {
          "role": "derek",
          "text": [
            "用与演示方约定的一种语言跑一段验收样本，准备只承诺这次实测覆盖的词表范围。",
            "Run one acceptance sample in an agreed demo language and prepare to promise only the glossary scope that this test actually covers."
          ]
        },
        {
          "role": "p",
          "text": [
            "让独立审阅者先听录音写下听到的术语，再与转写结果对照。",
            "Have an independent reviewer listen to the recording and write down the terms before comparing them with the transcript."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队只能在 AI 建议、快捷键和脚本模板中维护两项开发者辅助功能。你的建议从哪儿开始？",
        "The team can maintain only two of AI suggestions, keyboard shortcuts, and script templates. What starts your recommendation?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "问不同经验的开发者各自在哪项功能上真省了时间。",
            "Ask developers at different experience levels where each feature actually saves time."
          ]
        },
        {
          "role": "derek",
          "text": [
            "列清楚内部用户已依赖的功能，以及停用前要承诺什么。",
            "List what internal users already rely on and what must be promised before removal."
          ]
        },
        {
          "role": "mark",
          "text": [
            "检查使用次数是否把默认加载误当主动调用。",
            "Check whether the usage figures mistake automatic loading for deliberate use."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找可独立维护的部分，必要时先把三项的依赖解开。",
            "Find independently maintainable pieces and decouple the features first if needed."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "语音留言系统开始给客服生成摘要。试点称省了时间，但有人说回电号码偶尔会丢。你先做什么？",
        "A voicemail system now generates support summaries. The pilot reports time savings, but staff say callback numbers sometimes disappear. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "留一条带合成号码的测试留言，去客服页面看号码实际有没有出现。",
            "Leave a test voicemail with a synthetic callback number and see whether it actually appears on the support screen."
          ]
        },
        {
          "role": "p",
          "text": [
            "请获准的复核者先独立听写号码，再对照转写和摘要，定位号码是在哪一环消失的。",
            "Have an authorized reviewer transcribe the number independently, then compare the transcript and summary to locate where it disappeared."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问哪些留言最需要摘要、漏号码谁得回头重听，再决定在哪类留言里继续试点。",
            "Ask which messages benefit most and who has to listen again when a number is missing before deciding where to continue the pilot."
          ]
        },
        {
          "role": "mark",
          "text": [
            "复核节省时间的算法是否包含重听和补录，再用原样本重算。",
            "Check whether the time-savings measure includes replaying messages and re-entering numbers, then recalculate on the original sample."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "报销表单要改版。一位同事说，只用键盘填到选部门时最费劲。你会先做什么？",
        "The expense form is being redesigned. A colleague says choosing a department is the hardest part when using only a keyboard. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "只用键盘从填表走到提交，记下焦点第一次走丢的位置。",
            "Complete and submit the form using only the keyboard, noting where focus first goes astray."
          ],
          "role": "alex"
        },
        {
          "text": [
            "确认部门选择器和提交接口如何衔接，找一个可单独替换选择器的接点。",
            "Trace how the department picker connects to submission and find a way to replace the picker on its own."
          ],
          "role": "leo"
        },
        {
          "text": [
            "问只用键盘填报销单的同事，选部门卡住时是多花时间还是得请人帮忙，据此判断先解决哪种障碍。",
            "Ask colleagues who file expenses using only the keyboard whether choosing a department costs extra time or forces them to ask for help. Use that to decide which barrier to address first."
          ],
          "role": "lena"
        },
        {
          "text": [
            "和财务确认此次改版必须支持哪些键盘操作，以及怎样才算验收通过。",
            "Agree with Finance on which keyboard interactions the redesign must support and how they will be accepted."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服工单平均关闭得更快了，但西语用户说还是得再问一次。你先看什么？",
        "Support tickets are closing faster on average, but Spanish-speaking users say they still have to ask twice. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "翻看结单时长的统计规则，确认重开和跨语种转接是怎么计入的。",
            "Review the time-to-close definition to see how reopens and transfers between language queues are counted."
          ],
          "role": "mark"
        },
        {
          "text": [
            "和西语队列负责人确认能给出的答复时限，以及转接后由谁回访。",
            "Confirm with the Spanish-language queue lead what response time can be promised and who follows up after a transfer."
          ],
          "role": "derek"
        },
        {
          "text": [
            "在授权范围内，对照工单状态记录和消息系统的发送记录，区分「已结单」与「已答复」。",
            "Within authorized access, compare ticket status history with outbound message records to distinguish closure from a reply."
          ],
          "role": "p"
        },
        {
          "text": [
            "发一条测试咨询，看看用户现在收到的是具体答复，还是只有结单通知。",
            "Send a test inquiry and see whether the user currently gets a substantive reply or just a closure notice."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "研究团队想用一款工具共享访谈摘录，预算只够做一次试用评估。你先验证什么？",
        "The research team wants a tool for sharing interview excerpts and has budget for just one evaluation. What do you verify first?"
      ],
      "options": [
        {
          "text": [
            "用虚构访谈试一次导出，确认摘录、标签和来源引用能一起带走。",
            "Export a fictional interview to see whether excerpts, tags, and source references stay together."
          ],
          "role": "leo"
        },
        {
          "text": [
            "对照已批准的同意说明和独立的访问记录，确认两者分别能说明什么。",
            "Compare the approved consent wording with independently generated access records and note what each can establish."
          ],
          "role": "p"
        },
        {
          "text": [
            "问研究结果的使用者，有没有一项协作工作值得为新工具增加维护时间。",
            "Ask people who use research findings whether any collaboration task is worth the extra maintenance."
          ],
          "role": "lena"
        },
        {
          "text": [
            "查看试用报告对「找到相关摘录」的定义，再用一条真实查询验证这个口径。",
            "Check how the trial report defines finding a relevant excerpt, then test that definition with a real query."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "两位研究员旁听了同一场访谈，一个说参与者懂搜索筛选器，一个说只是照提示点了。你先做什么？",
        "Two researchers observed the same interview. One says the participant understood the search filters; the other says the participant just followed a prompt. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "在授权范围内保留任务与操作的时间点，对照参与者当场的操作和访后解释。",
            "Within authorized access, keep the task and action timestamps and compare what the participant did with their post-task explanation."
          ],
          "role": "p"
        },
        {
          "text": [
            "先问这个分歧会改变哪项设计决策，再决定是否值得追加访谈。",
            "Ask which design decision the disagreement would change before spending time on another interview."
          ],
          "role": "lena"
        },
        {
          "text": [
            "用无提示的任务观察下一位参与者能否自己筛出目标结果。",
            "Give the next participant an unprompted task and observe whether they can filter to the target result."
          ],
          "role": "alex"
        },
        {
          "text": [
            "和报告接收方确认：这次能交付观察事实，但暂不承诺对理解程度下结论。",
            "Agree with the report recipient that this round can deliver observations but not yet a conclusion about understanding."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "分析师可以用模板自助生成报表，但每周的答疑会仍坐满。下次会前你先查什么？",
        "Analysts can generate reports from a self-service template, but the weekly help session is still full. What do you check before the next session?"
      ],
      "options": [
        {
          "text": [
            "跟一位新分析师走到报表生成，看看现在在哪一步需要场外帮助。",
            "Watch a new analyst generate a report and see where they currently need outside help."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核对「自助完成」的定义：生成过报表是否就算完成，即使有人在旁协助。",
            "Check whether the self-service definition counts a generated report as complete even if someone helped."
          ],
          "role": "mark"
        },
        {
          "text": [
            "按提问用途分组，看哪些问题值得改模板，哪些更适合保留人工答疑。",
            "Group questions by what analysts are trying to do and decide which merit template changes versus live help."
          ],
          "role": "lena"
        },
        {
          "text": [
            "拆出模板、数据取数和说明文档的依赖，找出能单独改动的环节。",
            "Map the dependencies between the template, data retrieval, and instructions to find what can change independently."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服指南和数据词典里都用了「停用」，意思却不一样。你会先补哪项材料？",
        "The support guide and the data dictionary both use “deactivated,” but mean different things. What do you document first?"
      ],
      "options": [
        {
          "text": [
            "列出两种含义分别允许客服对用户说什么，并请业务负责人确认。",
            "List what Support can tell users under each meaning and ask the business owner to confirm."
          ],
          "role": "derek"
        },
        {
          "text": [
            "记下两份资料的版本，再找一份独立的流程记录，确认两种说法是否指同一步。",
            "Record both versions and consult a separate workflow record to check whether the terms refer to the same step."
          ],
          "role": "p"
        },
        {
          "text": [
            "画出状态从源系统流向客服界面的路径，标明术语应该在哪一层转换。",
            "Map the state from the source system to the support interface and show where the label should be translated."
          ],
          "role": "leo"
        },
        {
          "text": [
            "查清原定义用于哪个版本和读者，并列出改名后需要复核的报表口径。",
            "Identify the original definition’s version and audience, and note which reporting definitions a rename would require reviewing."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "日历集成要支持跨时区反复预订会议室。测试只来得及做一项，你会选什么？",
        "A calendar integration needs recurring room bookings across time zones. There’s time for one check. Which do you choose?"
      ],
      "options": [
        {
          "text": [
            "验证在停用同步后，前台还能从会议室系统维护主日程。",
            "Verify that the front desk can maintain the master schedule in the room system if sync is disabled."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用两个时区的普通测试账号走一遍重复预订，核对首场和后续场次在参与者日历与门牌屏上显示的时间。",
            "Use standard test accounts in two time zones to make a recurring booking. Check the first and later occurrences as displayed in attendees’ calendars and on the room display."
          ],
          "role": "alex"
        },
        {
          "text": [
            "向日历供应商核实跨夏令时的重复邀请行为，再决定能承诺哪些预订类型。",
            "Confirm how the calendar vendor handles recurring invitations across daylight-saving transitions before committing to supported booking types."
          ],
          "role": "derek"
        },
        {
          "text": [
            "用合成预订对照日历系统和会议室预订库各自产生的记录，找出时间偏差从哪端出现。",
            "Use a synthetic booking to compare independently produced records from the calendar and booking systems and see where a time discrepancy first appears."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新同事要在三个门户之间跳转才能完成入职；现在只够维护一份入职资源。你先做什么？",
        "New hires jump between three portals to complete onboarding, and there’s capacity to maintain just one resource. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "问最近入职的人哪份资源真正帮他们完成了工作，哪些只是重复指路。",
            "Ask recent hires which resource actually helped them complete tasks and which ones just repeated directions."
          ],
          "role": "lena"
        },
        {
          "text": [
            "列出入职第一天已承诺可完成的任务，请各门户负责人确认交付边界。",
            "List the promised day-one tasks and ask each portal owner to confirm what they can deliver."
          ],
          "role": "derek"
        },
        {
          "text": [
            "复查三份资源的点击率采集口径，看看强制跳转是否被算作主动使用。",
            "Review click-tracking definitions across the resources to see whether mandatory redirects count as intentional visits."
          ],
          "role": "mark"
        },
        {
          "text": [
            "梳理开户、培训和设备领取依赖的系统，确定可以合并导航、但不能中断的步骤。",
            "Map the systems needed for account setup, training, and equipment pickup to see where navigation can be consolidated without breaking a step."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "报表平台有两块同名的「活跃团队」看板：一块只数登录，另一块也看协作，但维护更贵。只够留一块，你先查什么？",
        "A reporting platform has two dashboards called “Active Teams.” One counts only sign-ins; the other includes collaboration but costs more to maintain. With room for one, what do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "拿测试团队的一次近期协作为例，打开两块看板，看看使用者实际上能辨认什么。",
            "Open both dashboards and use a recent collaboration event from a test team to see what a viewer can actually distinguish."
          ]
        },
        {
          "role": "p",
          "text": [
            "按权限对齐测试团队单独保留的协作事件与两块看板的上游记录，判断它们各用了哪些来源。",
            "With approved access, match separately retained collaboration events against source records for both dashboards to see what each relies on."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问使用者拿看板是要判断哪些团队需要支持，还是只核对谁登录，再按决策需要取舍。",
            "Ask whether people use the dashboard to decide which teams need help or just to check sign-ins, then choose based on the decision it serves."
          ]
        },
        {
          "role": "mark",
          "text": [
            "并列写出两块看板的「活跃」定义、时间窗和计数单位，先标清哪些数字不可直接比较。",
            "Lay out both definitions of active, their time windows, and their counting units. Flag numbers that cannot be compared directly."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "外勤巡检表能离线填写，但照片有时要等回到办公室才传得上。要改流程，你先做什么？",
        "Field inspectors can fill out forms offline, but photos sometimes won’t upload until they return to the office. What do you do first before changing the workflow?"
      ],
      "options": [
        {
          "text": [
            "在低带宽下完成一轮巡检，看看员工能否辨认哪些照片已上传、哪些还在等。",
            "Complete an inspection on a slow connection and check whether staff can tell which photos have uploaded and which are still waiting."
          ],
          "role": "alex"
        },
        {
          "text": [
            "画出本地草稿、照片队列和服务器记录之间的关系，找一个不改表单就能调整上传的接点。",
            "Map local drafts, the photo queue, and server records to find where uploads can change without rewriting the form."
          ],
          "role": "leo"
        },
        {
          "text": [
            "和巡检员确定哪些照片必须现场交付，哪些延后上传也不耽误业务。",
            "Ask inspectors which photos must be delivered on site and which can wait without impeding the work."
          ],
          "role": "lena"
        },
        {
          "text": [
            "和接收部门定义「巡检已交付」是否包含照片，以及照片延迟时的通知时限。",
            "Agree with the receiving team on whether an inspection counts as delivered without its photos and when delays must be communicated."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "快速入门文档的示例有人跑通、有人卡在读取配置。你先从哪查起？",
        "Some readers can run the quickstart example, while others get stuck loading configuration. Where do you start?"
      ],
      "options": [
        {
          "text": [
            "找出示例通过测试时的版本和环境，确认测试有没有预先配置默认路径。",
            "Find the version and environment where the example passed and check whether the test set up a default path in advance."
          ],
          "role": "mark"
        },
        {
          "text": [
            "先和维护者确认文档能承诺支持哪些环境，再统一对读者的回复。",
            "Confirm which environments the maintainers can commit to supporting before agreeing on a reply to readers."
          ],
          "role": "derek"
        },
        {
          "text": [
            "保留脱敏后的报错和文档版本，用独立的安装记录区分「没生成配置」和「生成后读错位置」。",
            "Keep the redacted error and documentation version, and use a separately generated install log to distinguish a missing config from a config read from the wrong location."
          ],
          "role": "p"
        },
        {
          "text": [
            "在干净环境里照文档逐步操作，找出新读者现在第一次走不下去的地方。",
            "Follow the guide in a clean environment and identify the first point where a new reader gets stuck today."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "采购团队想让工单自动生成订单草稿，但供应商编码在两套系统里不一样。你先弄清什么？",
        "Procurement wants tickets to create draft orders automatically, but vendor IDs differ across the two systems. What do you clarify first?"
      ],
      "options": [
        {
          "text": [
            "确定哪个系统维护供应商标识，并画出查不到映射时如何保留人工下单路径。",
            "Identify the source of record for vendor IDs and map how to keep manual ordering available when there is no match."
          ],
          "role": "leo"
        },
        {
          "text": [
            "比较授权的供应商登记和订单历史，确认它们能否独立说明是供应商改名还是重复建档。",
            "Compare authorized vendor registry and order records to see whether they can independently distinguish a rename from a duplicate entry."
          ],
          "role": "p"
        },
        {
          "text": [
            "先问采购哪些工单最耗手工录入时间，再决定哪些类别值得自动生成草稿。",
            "Ask Procurement which tickets take the most manual entry before deciding which categories merit automation."
          ],
          "role": "lena"
        },
        {
          "text": [
            "核对映射样本是否包含旧编码和多分支供应商，判断既有匹配率能否用于这批工单。",
            "Check whether the mapping sample includes retired IDs and vendors with multiple branches before applying the existing match rate to these tickets."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "培训录像的字幕已经能打开，学员仍说听不清关键术语。你会先做什么？",
        "Captions can now be enabled on training recordings, but learners say key terms are still hard to follow. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "按反馈时点请获准的复核者先独立听辨音轨，再与实际字幕对照，分开记音轨不清和字幕转错的地方。",
            "At the reported timestamps, have an authorized reviewer listen to the audio independently before checking the captions. Note unclear audio separately from caption errors."
          ],
          "role": "p"
        },
        {
          "text": [
            "问学员哪些术语关系到完成练习，先把校字幕的时间用在这些片段。",
            "Ask learners which terms they need to complete the exercise and prioritize those clips for caption review."
          ],
          "role": "lena"
        },
        {
          "text": [
            "关闭声音、只看现有字幕完成一题，找出哪条操作指令读不懂。",
            "Mute the audio and try an exercise from the current captions alone to see which instruction is unclear."
          ],
          "role": "alex"
        },
        {
          "text": [
            "和培训团队确认哪些录像可以继续作为必修材料，哪些需补文字说明后再用。",
            "Agree with the training team on which recordings can stay mandatory and which need written instructions first."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部知识库搜索的点击率变高了，同事却更常在群里问「最新版在哪」。你先做什么？",
        "Click-through in the internal knowledge base is up, but coworkers ask “Where’s the latest version?” in chat more often. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "用常见问法搜几次，看看同事现在在前几条结果里能否辨认最新版。",
            "Run a few common queries and see whether coworkers could identify the current version among the top results."
          ],
          "role": "alex"
        },
        {
          "text": [
            "查清点击率的分母和统计规则，确认同一次搜索点开多份旧文档会怎样计数。",
            "Check the click-through denominator and how opening several old documents from the same search is counted."
          ],
          "role": "mark"
        },
        {
          "text": [
            "比较群里常问的任务，判断最值得投入的是搜索排序、维护文档还是明确负责人。",
            "Compare the tasks frequently raised in chat and decide whether ranking, document upkeep, or clearer ownership deserves the effort."
          ],
          "role": "lena"
        },
        {
          "text": [
            "确认每类文档的权威来源和版本字段，找出能在不换搜索引擎的情况下标最新版的办法。",
            "Identify the authoritative source and version field for each document type so the latest copy can be labeled without replacing search."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "双语客服要把傍晚队列交给另一时区。接班人只请你补一种资料，你选哪种？",
        "The bilingual support team is handing its evening queue to another time zone. The next shift asks for one additional resource. Which do you provide?"
      ],
      "options": [
        {
          "text": [
            "一张表，列清尚未兑现的答复、答复期限和每一项的接手人。",
            "A list of outstanding promises, reply deadlines, and the new owner for each."
          ],
          "role": "derek"
        },
        {
          "text": [
            "一张索引，指向可按授权查看的原始对话、交接时的状态和记录保留期限。",
            "An index of original conversations available through authorized access, their status at handoff, and record retention limits."
          ],
          "role": "p"
        },
        {
          "text": [
            "一份接管流程，写明改队列归属会影响哪些通知、又怎样切回。",
            "A takeover procedure showing which notifications change with queue ownership and how to switch back."
          ],
          "role": "leo"
        },
        {
          "text": [
            "一张口径卡，说明两边怎样计算等待时间，哪些历史数字不能直接对比。",
            "A definitions card showing how each shift measures wait time and which historical numbers aren’t directly comparable."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "志愿活动的报名表要接到排班工具，候补名单以前是手工维护的。你会先测哪一步？",
        "A volunteer signup form will feed the scheduling tool. The waitlist used to be maintained by hand. What do you test first?"
      ],
      "options": [
        {
          "text": [
            "试着暂停导入，确认组织者仍能维护候补顺序，并能在恢复导入时接上。",
            "Pause the import and verify that organizers can keep the waitlist in order and resume without losing their place."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用测试名额走一遍取消与递补，看看候补参与者实际收到什么通知。",
            "Run a cancellation and waitlist promotion with test entries and see what notice the waitlisted participant actually gets."
          ],
          "role": "alex"
        },
        {
          "text": [
            "和活动负责人核对候补时限与确认规则，再决定报名页能向参与者承诺什么。",
            "Confirm waitlist deadlines and confirmation rules with the event owner before promising anything on the signup page."
          ],
          "role": "derek"
        },
        {
          "text": [
            "拿一组测试记录对照报名表原始提交和排班工具自己的变更记录，验证能否还原递补依据。",
            "Compare original form submissions with the scheduler’s own change history for a test case to see whether the promotion can be explained afterward."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "三组人分别维护同一份数据词典的副本，每次改字段都要更新三遍。你先提出哪项调整？",
        "Three teams maintain copies of the same data dictionary and have to update each field three times. What change do you propose first?"
      ],
      "options": [
        {
          "text": [
            "逐组确认副本实际满足了什么需求，再决定哪些内容可以合并、哪些得分开。",
            "Identify what need each copy actually serves before deciding what can be combined and what needs to stay separate."
          ],
          "role": "lena"
        },
        {
          "text": [
            "与三组约定谁确认字段变更，以及下游最晚何时能看到更新。",
            "Agree with all three teams on who signs off on field changes and when downstream teams can expect the update."
          ],
          "role": "derek"
        },
        {
          "text": [
            "抽查曾有分歧的字段，分清是副本更新迟了，还是原本就有不同业务定义。",
            "Sample fields with prior discrepancies to separate delayed updates from genuinely different business definitions."
          ],
          "role": "mark"
        },
        {
          "text": [
            "先用一个字段试验从同一来源生成三种视图，确认保留旧链接也能随时切回。",
            "Generate all three views from one source for a single field, checking that old links can keep working and the change can be undone."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "预订页显示测试环境空闲，值班群却说一直有人在用。团队在考虑要不要扩容。你先查什么？",
        "The booking page shows a test environment as free, but on-call says it has been occupied for hours. The team is considering adding capacity. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用普通测试账号走一次预订，确认页面说空闲时实际能不能拿到可用环境。",
            "Try booking with a standard test account and see whether an environment listed as free is actually usable."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照获准查看的预订历史和环境端独立记录的使用时点，区分没人预订和实际没人使用。",
            "Compare authorized booking history with usage times independently recorded by the environment to distinguish no booking from no actual use."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问谁真的需要整段独占，再比较加机器和改共享规则分别让谁承担成本。",
            "Find who really needs uninterrupted exclusive use, then compare who bears the cost of added capacity versus different sharing rules."
          ]
        },
        {
          "role": "mark",
          "text": [
            "先对齐「空闲」的定义和时间窗：系统算没有预订，还是没有运行中的任务？",
            "Align the definition of free and its time window: does it mean no booking or no running jobs?"
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "几个内部页面共用一套组件。有人反馈把文字调大后，有些表格的操作按钮看不全。你先做什么？",
        "Several internal pages share a component library. Some table actions are cut off at larger text sizes. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "调大系统字号，从列表进入编辑流程，记下哪些操作现在看得见却点不到。",
            "Increase the system text size, try editing from a list, and note which actions are visible but unreachable."
          ],
          "role": "alex"
        },
        {
          "text": [
            "拆清是公共表格还是页面布局在限宽，找一处改了不牵动其他页面的修复点。",
            "Check whether the shared table or the page layout is limiting width and find a fix that doesn’t require touching other pages."
          ],
          "role": "leo"
        },
        {
          "text": [
            "问依赖大字号的同事，哪些表格操作最常用，优先留出能完成它们的空间。",
            "Ask colleagues who rely on large text which table actions matter most and prioritize making room for them."
          ],
          "role": "lena"
        },
        {
          "text": [
            "和各页面负责人确认必须验收的字号、视口和任务组合。",
            "Agree with page owners on the text sizes, viewport widths, and tasks that must pass acceptance."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "借用设备还到服务台后显示「已归还」，下一位却仍不能预约。你会先查什么？",
        "Loan equipment shows as returned at the service desk, but the next person still can’t reserve it. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "查看旧流程对「归还」的定义，确认换系统后是否仍包含检查完毕和可借。",
            "Review the old definition of “returned” and check whether it still means inspected and ready to borrow in the new system."
          ],
          "role": "mark"
        },
        {
          "text": [
            "先和服务台确认哪些取件时间可以答复、哪些需要等检查完成再确认。",
            "Ask the service desk which pickup times can be offered now and which must wait for inspection."
          ],
          "role": "derek"
        },
        {
          "text": [
            "按授权对照实物交接单与预约状态记录，区分实物已收回和设备已重新开放预约。",
            "With authorized access, compare the physical intake record with reservation status history to distinguish receipt from renewed availability."
          ],
          "role": "p"
        },
        {
          "text": [
            "用一件测试设备走完归还和再预约，找出普通借用者哪一步被挡住。",
            "Return and rebook a test device to see where a regular borrower is currently blocked."
          ],
          "role": "alex"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部测试数据生成器给了好几个团队，维护者却要转岗。考虑交给谁之前，你先看什么？",
        "Several teams use an internal test-data generator, but its maintainer is moving to another role. Before deciding who should take it on, what do you check?"
      ],
      "options": [
        {
          "text": [
            "盘点生成器依赖的模板和接口，确认能否导出测试样本并交给团队独立运行。",
            "Inventory the templates and interfaces it depends on and see whether teams can export fixtures and run it independently."
          ],
          "role": "leo"
        },
        {
          "text": [
            "挑一批实际生成的测试样本，把执行记录与接收方独立记下的批次号、模板版本核对，确认交接后还能追溯。",
            "Pick an actual generated fixture batch and compare the run log with the receiving team’s independent record of its batch ID and template version to see if it can be traced after handoff."
          ],
          "role": "p"
        },
        {
          "text": [
            "问实际使用者哪些样本每周都靠它产出，哪些自定义功能可以少维护。",
            "Ask actual users which fixtures depend on it weekly and which custom features could receive less maintenance."
          ],
          "role": "lena"
        },
        {
          "text": [
            "复核生成器原有的覆盖证明，确认哪些断言还适用于现在的样本版本。",
            "Review the original coverage evidence to see which assertions still apply to current fixture versions."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "导师说新同事能独立做代码评审，新同事却说还得靠会前预演。你先怎么弄清？",
        "Mentors say new hires can review code independently, but the new hires say they still rely on a rehearsal. What do you do first?"
      ],
      "options": [
        {
          "text": [
            "经参与者同意，对照正式评审记录和单独记下的预演安排，区分独立判断和预先得到的提示。",
            "With participants’ consent, compare review records with separately kept rehearsal notes to distinguish independent judgment from advance prompting."
          ],
          "role": "p"
        },
        {
          "text": [
            "问双方哪些预演工作提升了评审质量，哪些因成本太高只适合第一次用。",
            "Ask both groups which rehearsal activities improve review quality and which cost too much to keep beyond the first session."
          ],
          "role": "lena"
        },
        {
          "text": [
            "观察下一次低风险练习何时需要导师提示，记录新同事能独立完成的步骤。",
            "Observe the next low-risk practice review, noting when a mentor prompt is needed and what the new hire can do alone."
          ],
          "role": "alex"
        },
        {
          "text": [
            "与带教负责人约定哪些评审可以单独接手、哪些暂时还得安排搭档。",
            "Agree with the training lead on which reviews new hires can take alone and which still require a partner."
          ],
          "role": "derek"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "设计组出了面向工程师的标注模板，但交接问题数量没降。你先找哪类线索？",
        "Design introduced an annotation template for engineers, but handoff questions haven’t gone down. What clue do you look for first?"
      ],
      "options": [
        {
          "text": [
            "跟一个工程师从打开设计稿走到开始实现，看看最近一次在哪个标注上卡住。",
            "Watch an engineer move from opening a design to starting implementation and note which annotation causes the first holdup."
          ],
          "role": "alex"
        },
        {
          "text": [
            "核对上线前后「交接问题」的分类是否一致，尤其区分澄清需求和询问标注位置。",
            "Check whether handoff questions were categorized consistently before and after, especially clarifying requirements versus locating annotations."
          ],
          "role": "mark"
        },
        {
          "text": [
            "问不同团队最常要确认的设计信息，再决定是否继续要求每项标注都填。",
            "Ask different teams what design information they most often need before deciding whether every annotation field should stay mandatory."
          ],
          "role": "lena"
        },
        {
          "text": [
            "找出哪些信息已经来自组件库，看看能否保留唯一来源、不再在设计稿里手填一遍。",
            "Identify which information already comes from the component library and see if it can have one source rather than being re-entered on every design."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "合作方需要接入活动取消通知，文档只能先补一节。你会补什么？",
        "A partner needs to integrate event cancellation notifications. You can add one documentation section first. What do you add?"
      ],
      "options": [
        {
          "text": [
            "写清通知交付的约定、示例验收范围，以及接收端需要满足的前提。",
            "Document delivery commitments, the acceptance scope covered by the examples, and what the receiving side must have ready."
          ],
          "role": "derek"
        },
        {
          "text": [
            "用示例说明如何按授权关联发送方和接收方的独立记录，并标明各自的保留期限。",
            "Show how authorized teams can correlate independently produced sender and receiver records, and state their retention periods."
          ],
          "role": "p"
        },
        {
          "text": [
            "画出事件来源、通知接收方和备用查询的依赖，说明停用接收器后怎样继续核对取消状态。",
            "Map dependencies between the event source, notification receiver, and fallback lookup, including how to check cancellations if the receiver is disabled."
          ],
          "role": "leo"
        },
        {
          "text": [
            "补上示例验证过的接口版本，以及哪些旧行为不能拿来推断当前版本。",
            "Document the interface versions verified by the examples and which older behaviors can’t be assumed to hold now."
          ],
          "role": "mark"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "自助打印终端要加扫码领取，但有人没有可扫码的手机。试用现场只能设一个检查点，你选什么？",
        "A self-service print station is adding pickup by QR code, but some people don’t have a phone they can use to scan it. What one check do you set up for the trial?"
      ],
      "options": [
        {
          "text": [
            "演练如何停用扫码功能，同时保留原有的领取路径和待领队列。",
            "Rehearse turning off QR pickup while keeping the original pickup path and pending queue intact."
          ],
          "role": "leo"
        },
        {
          "text": [
            "用普通账号、不用手机走一遍领取流程，看看能否在终端旁完成。",
            "Use a regular account and no phone to see whether pickup can be completed at the station."
          ],
          "role": "alex"
        },
        {
          "text": [
            "和服务台确认辅助领取需要什么条件，再决定试用告示写哪些可用时段。",
            "Confirm with the service desk what assisted pickup requires before deciding which hours the trial notice can advertise."
          ],
          "role": "derek"
        },
        {
          "text": [
            "用测试任务对照排队状态与打印机完成记录，确认事后能否区分「领不到」和「没打印」。",
            "Compare queue state with printer completion records for a test job to see whether a pickup problem can be distinguished from a job that never printed."
          ],
          "role": "p"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "给内部工具提供每周答疑、维护文档和做引导提示，现在只能保证其中两项。你先查什么？",
        "For an internal tool, you can maintain only two of weekly office hours, documentation, and in-app guidance. What do you check first?"
      ],
      "options": [
        {
          "text": [
            "找出每种渠道实际解决了哪些问题，停掉任何一项会让哪类同事多花时间。",
            "Find which problems each channel actually solves and whose work would take longer if one were dropped."
          ],
          "role": "lena"
        },
        {
          "text": [
            "盘点已对使用团队承诺的服务时段和文档更新期限，找出需要重谈的部分。",
            "List office-hour availability and documentation turnaround already promised to teams, and identify what needs renegotiation."
          ],
          "role": "derek"
        },
        {
          "text": [
            "检查渠道效果的数据是否可比，特别是多次追问和一次解决有没有分开统计。",
            "Check whether effectiveness data are comparable across channels, especially whether repeat questions are separated from issues resolved on the first try."
          ],
          "role": "mark"
        },
        {
          "text": [
            "确认停用某个渠道后，现有入口还能不能把同事引到可维护的帮助资源。",
            "Check whether existing entry points can still lead coworkers to maintained help if one channel ends."
          ],
          "role": "leo"
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部编辑器调高默认对比度后，有人终于看清代码，也有人说更难区分错误标注和选中状态。你先做什么？",
        "An internal editor raised its default contrast. Some coworkers can finally read the code; others say error markers are harder to tell apart from selections. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用测试项目开当前主题，按正常编辑流程走到两种状态同时出现，确认能不能分清。",
            "Open the current theme on a test project and follow a normal editing workflow until both states appear, then see whether they can be distinguished."
          ]
        },
        {
          "role": "p",
          "text": [
            "在获准测试里对照主题变更记录与独立采集的实际渲染状态，查混淆出现在哪个版本。",
            "In an approved test, compare theme change records against independently captured renders to find which version introduced the confusion."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问谁依赖新对比度、谁更容易误判标注；先保阅读改善，再优先解决会导致误操作的状态。",
            "Ask who needs the new contrast and who misreads markers. Keep the readability gains and prioritize states where confusion leads to mistakes."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对旧验收是否只测静态文字对比度，漏了错误标注和选中状态重叠的情形。",
            "Check whether earlier acceptance tests measured only static text contrast and omitted overlaps between error markers and selections."
          ]
        }
      ],
      "kind": "it"
    }
  ]
];
