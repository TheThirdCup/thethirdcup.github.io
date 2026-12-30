export const rounds = [
  [
    {
      "text": [
        "共享日期库重构后，遇到空值就会报错。评审只剩十分钟，你先看什么？",
        "A refactor made the shared date library throw an error on missing values. There are ten minutes left in the review. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在预览环境试着保存一份没填日期的草稿。",
            "Try saving a draft without a date in the preview app."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找出哪些调用方必须维持原有行为，看看能不能只让新接口报错。",
            "Find out which callers need the old behavior and see if only the new API can throw."
          ]
        },
        {
          "role": "lena",
          "text": [
            "弄清这次改动能防住什么误用，值不值得让调用方跟着改。",
            "Find out what misuse this prevents and whether it's worth making callers change."
          ]
        },
        {
          "role": "derek",
          "text": [
            "跟接收这个库的团队确认：这次合并必须兼容旧调用，还是允许破坏兼容性？",
            "Ask the teams using the library whether this merge has to keep existing calls working or can include a breaking change."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "集成测试一重试就能通过，可第一次跑总是超时，每次卡的位置还不一样。你先查什么？",
        "The integration tests pass on retry, but the first run keeps timing out in different places. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "看看统计通过率时，有没有拿重试通过覆盖首轮失败。",
            "Check whether the pass rate counts a passing retry in place of a failed first run."
          ]
        },
        {
          "role": "derek",
          "text": [
            "告诉排队的团队哪些合并得等门禁复核，以及什么时候会有下一次更新。",
            "Tell teams in the merge queue which merges need to wait until the gate is reviewed and when they'll get an update."
          ]
        },
        {
          "role": "p",
          "text": [
            "在获准查看的记录里，把首轮任务编号和运行器单独记录的资源事件对上。",
            "Use the records you're allowed to access to match first-run job IDs to resource events logged separately by the runner."
          ]
        },
        {
          "role": "alex",
          "text": [
            "找一台空闲的运行器，按平时的提交流程跑一遍，看还会不会超时。",
            "Run a submission the usual way on an idle runner and see if it still times out."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "构建缓存让 CI 快了不少，但原生模块的维护者想保留冷构建。你先弄清什么？",
        "The build cache has made CI much faster, but the native module maintainers want to keep cold builds. What do you find out first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "找找能在哪儿只给原生模块关掉缓存，不影响其他任务。",
            "Find where to turn off the cache for native modules without affecting other jobs."
          ]
        },
        {
          "role": "p",
          "text": [
            "把获准查阅的产物构建清单和缓存服务单独记录的命中情况对照一下。",
            "Compare the build manifests you're allowed to see with the cache service's own hit records."
          ]
        },
        {
          "role": "lena",
          "text": [
            "比一比维护者花了多久排查缓存问题，其他开发者又少等了多久。",
            "Compare the time maintainers spend troubleshooting the cache with the time other developers save."
          ]
        },
        {
          "role": "mark",
          "text": [
            "按冷启动、热缓存和模块类型分组，重新算一遍报告里的构建耗时。",
            "Recalculate the reported build times, breaking them down by cold start, warm cache, and module type."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "搜索索引白天跟不上，夜里才追平。团队只能先做一件事，你选哪件？",
        "The search index falls behind during the day and catches up overnight. The team can tackle one thing first. What do you pick?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "在授权范围内，把数据库的变更时间和搜索引擎单独记录的写入时间对上。",
            "Within your authorized access, match database change times to write times logged separately by the search engine."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问问使用方哪些内容得马上搜得到，哪些晚点也没关系。",
            "Ask users which content has to show up in search right away and which can wait."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在高峰期用一条合成记录计时，看从保存到能搜到要多久。",
            "At peak time, save a synthetic record and time how long it takes to show up in search."
          ]
        },
        {
          "role": "derek",
          "text": [
            "把已核实和还没核实的索引延迟分开，再告诉使用方现在能按什么时限安排工作。",
            "Separate the indexing delays you've verified from those you haven't, then tell users what turnaround they can count on."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "升级编译器后，二进制文件变小了，但有人说在老机器上启动变慢了。你先复查什么？",
        "The binaries are smaller after a compiler upgrade, but some people report slower startup on older machines. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在一台仍受支持的老款机器上装上当前版本，计时到可以操作为止。",
            "Install the current build on an older supported machine and time how long it takes to become usable."
          ]
        },
        {
          "role": "mark",
          "text": [
            "用相同的构建参数，在同一台老机器上重测新旧版本的冷启动。",
            "Retest cold starts for both versions on the same older machine, using the same build settings."
          ]
        },
        {
          "role": "lena",
          "text": [
            "了解有多少用户经常重启，以及包变小对谁有帮助。",
            "Find out how many users start it up frequently and who benefits from the smaller package."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认老机器能不能先用旧版，同时保证用户文件还能兼容。",
            "Check whether older machines can stay on the previous build for now without losing file compatibility."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "要删一个废弃的数据库列，原维护者只来得及留一条评审备注。你请对方写什么？",
        "You're about to drop a deprecated database column. The former maintainer has time for one review note. What do you ask them to write down?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "删列前要谁确认；如果没收到确认，这次发布怎么办。",
            "Who needs to sign off before the column is dropped, and what happens to the release if they don't."
          ]
        },
        {
          "role": "p",
          "text": [
            "以前的列访问记录在哪儿、谁能看、什么时候过期。",
            "Where the old access records for the column are kept, who can see them, and when they expire."
          ]
        },
        {
          "role": "leo",
          "text": [
            "哪个老任务可能还读这列，能不能先改用兼容视图。",
            "Which older job might still read the column, and whether it can use a compatibility view first."
          ]
        },
        {
          "role": "mark",
          "text": [
            "当初观察了多久才说「没发现读取」，要不要把月末任务也纳入观察再查一次。",
            "How long they monitored for reads before reporting none, and whether to check again with month-end jobs included."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "队列消费者的并发数要从 4 提到 16。预发只能先加一项检查，你加哪项？",
        "Queue consumer concurrency is going from 4 to 16. You can add one check in staging to start with. What is it?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "趁还有消息在处理时，把并发调回 4，确认已经领取的任务能正常跑完。",
            "Drop concurrency back to 4 while work is still in progress and make sure jobs already picked up can finish."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用合成请求测一下，从入队到能看到结果要等多久。",
            "Use synthetic requests to measure the time from when a request enters the queue to when its result is visible."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先核实下游的并发限额，再决定能不能承诺提速。",
            "Check the downstream concurrency limit before promising a speedup."
          ]
        },
        {
          "role": "p",
          "text": [
            "记下测试消息编号，把消息代理的投递记录和独立记录的业务写入结果对上，方便回头查重复处理。",
            "Record the test message IDs and match broker deliveries to separate application write records so you can investigate duplicates later."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "运行时架构评审在讨论要不要把缩略图生成拆成独立服务。你先问什么？",
        "In a review of the runtime architecture, there's a debate about making thumbnail generation its own service. What do you ask first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "拆开之后谁能少等，谁值班时又得多管一个服务？",
            "Who gets their thumbnails sooner after the split, and who has another service to support on call?"
          ]
        },
        {
          "role": "derek",
          "text": [
            "拆分前后，上传完成和预览可用分别能承诺在多久之内？",
            "Before and after the split, how soon can we promise that the upload will finish and, separately, that the preview will be ready?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "支持拆分的那次压测，有没有用到高峰期常见的大图？",
            "Did the load test used to make the case for the split include the large images we see at peak times?"
          ]
        },
        {
          "role": "leo",
          "text": [
            "能不能先拆出后台重算，让上传接口不用等新服务上线？",
            "Can we split out background regeneration first without making the upload API depend on the new service going live?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "文档站换了搜索索引。周报说搜索变快了，可读者说以前搜得到的页面现在找不到了。你先做什么？",
        "The docs site switched search indexes. The weekly report says search is faster, but readers can't find pages they used to find. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用读者常搜的词在现在的站点上试一下，看以前搜得到的页面还出不出现。",
            "Try the search terms readers usually use and see if the pages they used to find still show up on the site."
          ]
        },
        {
          "role": "p",
          "text": [
            "按页面编号，把获准查看的发布清单和搜索服务独立生成的入库记录对上。",
            "Match page IDs in the release manifests you're allowed to see against ingestion records generated separately by the search service."
          ]
        },
        {
          "role": "lena",
          "text": [
            "从搜不到的页面里挑出几篇入门或排障离不开的，优先恢复。",
            "Find the missing pages readers need most for getting started or troubleshooting and restore those first."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看看周报是不是只算了搜到结果的查询，再用同一套统计方法比较新旧索引。",
            "Check whether the weekly report counts only searches that returned results, then compare the old and new indexes using the same method."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "移动端准备把手动保存改成自动同步。评审时发现，用户坐地铁时经常断网。你先做什么？",
        "The mobile app is switching from manual saves to automatic sync. During review, you find out users often lose their connection on the subway. What do you do first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "看看没同步的修改能不能照常存进本地草稿，不依赖新的同步模块。",
            "Check whether unsynced edits can go into a regular local draft without relying on the new sync engine."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问清楚用户更想省掉手动保存，还是更想知道内容什么时候同步完。",
            "Find out what matters more to users: not having to save manually or knowing when their changes have synced."
          ]
        },
        {
          "role": "derek",
          "text": [
            "把断网时应用该怎么表现写清楚，作为客户端和服务端都能验证的验收条件。",
            "Write down what should happen offline as an acceptance criterion both the client and server teams can test."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用一台普通测试手机离线改草稿，强制停止应用，再连网重开，看看草稿最后显示的是什么。",
            "Edit a draft offline on a typical test phone and force-stop the app. Then reconnect, reopen it, and check what the draft shows."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "发布按钮已经点了，但包仓库只显示了部分目标平台的包。你先做什么？",
        "The release has started, but the package registry only shows builds for some of the target platforms. What do you do first?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "先别发全平台可用的通知，告诉接收方现在哪些平台的包已经能用了。",
            "Hold off on announcing that every platform is ready. Tell recipients which builds are available now."
          ]
        },
        {
          "role": "p",
          "text": [
            "在授权范围内记下缺包的平台和发布时间，再对照发布任务与仓库的收包记录。",
            "Within your authorized access, note which platforms are missing packages and when the release went out, then compare the release jobs with the registry's receipt records."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用下游平时的安装命令请求一个缺包平台的包，看看实际返回什么。",
            "Use the install command downstream users normally run to request a package for a missing platform, and see what comes back."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查清发布页是任务一结束就显示完成，还是等每个平台的产物都到了才算完成。",
            "Check whether the release page says it's done when the job ends or only after every platform's build arrives."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "用了新 ORM，常规报表的查询能写得更短，但还有少数得手写 SQL。评审时你先问什么？",
        "The new ORM makes routine report queries shorter, but a few still need hand-written SQL. What do you ask first in the review?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "能不能在获准使用的测试环境里，把 ORM 日志和数据库自己采集的执行计划对一下？",
            "Can we compare the ORM logs with the database's own execution plans in an approved test environment?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "常规报表少写的那些代码，值得让少数人长期维护两种写法吗？",
            "Is the code we save on routine reports worth having a few people maintain two ways of writing queries?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "评估用的联表和数据量，能代表那些最难维护的报表吗？",
            "Are the joins and data volumes in the test sample representative of the hardest reports to maintain?"
          ]
        },
        {
          "role": "leo",
          "text": [
            "能不能只换数据访问层的一部分，让特殊报表继续用原来的查询接口？",
            "Can we replace just part of the data access layer and let specialized reports keep using the existing query interface?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "导入译文时覆盖了几个版本的新文案，编辑组说能从旧目录找回来。你先做什么？",
        "A translation import overwrote some newer copy, and the editors say they can recover it from an old folder. What do you do first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "问编辑哪些改动是用户一定要看到的，按这个排恢复顺序。",
            "Ask the editors which changes users need to see, and use that to decide what should be restored first."
          ]
        },
        {
          "role": "alex",
          "text": [
            "打开受影响的各个语言版本页面，看看哪些提示现在还是错的。",
            "Open the affected pages in each language and check which messages are still wrong."
          ]
        },
        {
          "role": "derek",
          "text": [
            "按已经核实的语言版本调整验收范围，再告诉地区团队什么时候复核。",
            "Base acceptance on the language versions you've verified, and give the regional teams a time to check again."
          ]
        },
        {
          "role": "p",
          "text": [
            "用获准查看的资料，把这次导入的清单和翻译仓库的版本历史对一下，记清每种语言的文案从哪儿来。",
            "Use the records you're allowed to see to compare the import manifest with the translation repository's version history and record where each language version came from."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "数据正在从只写一个库改成双写。对账样本都对得上，但值班同事发现补写任务变多了。你先查什么？",
        "You're moving from writing to one database to writing to two. The reconciliation samples match, but the on-call team sees more repair jobs. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "把补写前和补写后的样本分开重算，看看是不是补写之后才对得上。",
            "Recheck the samples before and after repair to see whether the records match only after repairs."
          ]
        },
        {
          "role": "lena",
          "text": [
            "弄清双写让哪一方还能做哪些迁移操作，再看多出来的补写由谁承担。",
            "Find out what dual writes still make possible during the migration, who relies on that, and who handles the extra repairs."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认哪一侧还能做主写入口，以及停掉双写后，没做完的补写任务怎么收尾。",
            "Confirm which side can stay the primary write path and what happens to pending repairs if dual writes stop."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用合成数据更新一次，再分别从各个读入口查，看多久能读到新值。",
            "Make an update with synthetic data and time how long it takes each read endpoint to show the new value."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "打印任务服务的新值班同事只能跟你做一次交接演练。你们练什么？",
        "You have time for one handoff exercise with the new on-call engineer for the print job service. What do you practice?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "顺着一条测试作业找到打印服务器的接收记录，说明哪些字段可以留下。",
            "Trace a test job to the print server's receipt record and explain which fields you can keep."
          ]
        },
        {
          "role": "leo",
          "text": [
            "模拟格式转换服务不可用，看已经是标准格式的任务还能不能照常投递。",
            "Simulate a converter outage and see if jobs already in the standard format still get delivered."
          ]
        },
        {
          "role": "mark",
          "text": [
            "拿一份特别长的文档重测现在的超时判定，再说明当初用的是什么样本。",
            "Retest the current timeout rule with an unusually long document and explain what sample was used the first time."
          ]
        },
        {
          "role": "derek",
          "text": [
            "模拟一批打印作业延期，练习按现有服务约定通知接收方。",
            "Pretend a batch of print jobs is running late and practice notifying recipients under the current service agreement."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "SDK 加了批量读取接口，示例已经跑通。发候选包前，你先补哪项检查？",
        "The SDK has a new batch read API, and the example works. What check do you add before shipping the release candidate?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在空项目里装上候选包，试一次批量读取，其中有几项不存在。",
            "Install the candidate package in a blank project and try a batch read with a few missing items."
          ]
        },
        {
          "role": "derek",
          "text": [
            "确认批量读取至少需要哪个服务端版本，再更新支持清单。",
            "Check the oldest server version the batch API works with, then update the list of supported versions."
          ]
        },
        {
          "role": "p",
          "text": [
            "留下允许保留的测试请求编号，对照服务端的执行记录和客户端的返回结果。",
            "Keep the test request IDs you're allowed to retain, and compare what the server recorded with what the client got back."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找一个只支持单条读取的旧服务端，确认用原来的接口还能正常读取。",
            "Check that the existing interface still works with an older server that only supports single-item reads."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "命令行工具新版要改默认输出格式，写脚本的人想一直保留两种格式。你先提什么建议？",
        "The new CLI version will change the default output format. Script authors want to keep both formats indefinitely. What do you suggest first?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "针对已经发布的脚本，写清格式兼容会保留多久、到期前怎么通知。",
            "For scripts already released, spell out how long the old format will stay supported and how you'll give notice before support ends."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看看统计格式采用率时，有没有漏掉自动任务里不需要人操作的调用。",
            "Check whether the adoption figures leave out noninteractive calls from automated jobs."
          ]
        },
        {
          "role": "leo",
          "text": [
            "给机器可读格式一个需要明确指定的稳定选项，和给人看的默认输出分开。",
            "Give machine-readable output a stable option that callers explicitly select, separate from the default output people read."
          ]
        },
        {
          "role": "lena",
          "text": [
            "比一比长期维护两种格式和集中帮脚本作者迁移一次，各要花谁的时间。",
            "Compare whose time it would take to support both formats indefinitely versus helping script authors migrate once."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队想把 CI 失败提醒从邮件挪到聊天工具，但有些维护者不常登录。你先核实什么？",
        "The team wants to move CI failure alerts from email to chat, but some maintainers rarely log in to chat. What do you verify first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "触发一条测试提醒，看看接收端实际显示什么，点开能不能直达失败的任务。",
            "Trigger a test alert, see what shows up for the recipient, and check whether the link goes straight to the failed job."
          ]
        },
        {
          "role": "p",
          "text": [
            "把获准查看的 CI 发送记录和接收端单独生成的收件记录对一下，分清是没发还是发了没到。",
            "Compare the CI send logs you're allowed to see with records generated separately on the receiving side, so you can tell unsent alerts from alerts that didn't arrive."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问问谁会多出一个要盯的工具，谁得靠邮件才能及时接手，再决定要不要保留两种提醒方式。",
            "Ask who would have another tool to watch and who needs email to respond in time, then decide whether to keep both channels."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看看试点是发出去就算成功，还是收到才算，再确认有没有让不常登录的人参与。",
            "Check whether the pilot counts an alert as successful when it's sent or when it's received, and whether it included people who rarely log in."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "代码评审时，有人提议让三个模块用同一种类型来返回错误。你先试哪一步？",
        "In code review, someone suggests having three modules return the same error type. What do you try first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "问调用方现在为了处理这些异常多写了哪些逻辑，再看统一类型能省多少。",
            "Ask callers what extra handling they write for these errors today and how much a common type would save."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先跟使用方说清楚，哪些现有的错误处理行为还必须通过验收。",
            "Agree with the teams that use the modules on which existing error behaviors still have to pass acceptance tests."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在预览客户端触发一个可重试的错误，确认用户还能看到重试选项。",
            "Trigger a retryable error in the preview client and check that users still see a retry option."
          ]
        },
        {
          "role": "leo",
          "text": [
            "先给一个模块加转换层，另外两个模块的接口先不动。",
            "Add an adapter to one module first and leave the other two interfaces alone."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "夜间归档任务报「无工作项」，可对象存储一直在增长。你先查什么？",
        "The nightly archive job says there's no work, but object storage keeps growing. What do you check first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "用获准查看的记录，对照计划任务的运行时间和对象存储单独记录的写入时间。",
            "Use the records you're allowed to see to compare the scheduled job's run times with write times logged separately by object storage."
          ]
        },
        {
          "role": "alex",
          "text": [
            "让一个测试对象满足归档条件，下轮任务跑完后看看它有没有移到归档层。",
            "Make a test object eligible for archiving and see if the next run moves it to the archive tier."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查查报「无工作项」的那条查询，是不是把还在追加写入的对象排除在外了。",
            "Check whether the query behind the no-work result leaves out objects that are still being appended to."
          ]
        },
        {
          "role": "derek",
          "text": [
            "查清归档延期可能影响哪条容量承诺，告诉负责人下次什么时候复核。",
            "Find out which capacity commitment the archive delay puts at risk and tell the owner when you'll check again."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "构建团队想让所有构建器都用同一个基础镜像。评审时你先追问什么？",
        "The build team wants to use one base image for every builder. What do you ask first in the review?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "少维护几个镜像省下的人力，抵得过各团队不能再自选工具链的代价吗？",
            "Does the time saved maintaining images make up for teams no longer being able to choose their toolchains?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "兼容性测试有没有测到受支持的最老编译器和非默认架构？",
            "Did compatibility testing cover the oldest supported compiler and non-default architectures?"
          ]
        },
        {
          "role": "leo",
          "text": [
            "能不能按项目逐个切换，并保留上一版镜像，不一下子换掉所有构建器？",
            "Can we switch one project at a time and keep the previous image instead of moving every builder at once?"
          ]
        },
        {
          "role": "p",
          "text": [
            "试验结束后，能不能用镜像仓库清单和运行器各自的记录，独立核对究竟用过哪个镜像版本？",
            "After the trial, can we use registry manifests and runner records to independently check which image versions the builders actually used?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "一起编辑文档时间长了，偶尔会出现冲突提示，刷新之后还能继续。你先做什么？",
        "The collaborative editor sometimes reports a conflict during long sessions, but people can keep editing after a refresh. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用两个测试账号同时编辑，刷新后看看两边改过的内容是不是都还在。",
            "Edit at the same time with two test accounts, then refresh and see if both sets of edits are still there."
          ]
        },
        {
          "role": "derek",
          "text": [
            "告诉支持团队，哪些情况下已经确认可以继续编辑，以及下次什么时候更新。",
            "Tell Support under what conditions you've verified that editing can continue, and give them a time for the next update."
          ]
        },
        {
          "role": "p",
          "text": [
            "获准后记下冲突时的版本号和时间，再跟独立的修订历史核对。",
            "Once authorized, note the revision IDs and times for the conflicts and check them against the separate revision history."
          ]
        },
        {
          "role": "lena",
          "text": [
            "先问常常一起编辑很久的用户，冲突和重做会多大程度打断他们的工作。",
            "Ask users who spend long stretches editing together how much conflicts and rework interrupt their work."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新版文件解析器能接收的文件更多了，但支持团队觉得出了问题更难解释。你先做什么？",
        "The new file parser accepts more files, but Support says problems are harder to explain. What do you do first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "看看哪些用户真的少返工了，再算算支持团队要多花多少时间解释。",
            "Find out which users actually save themselves rework and how much extra explaining Support has to do."
          ]
        },
        {
          "role": "leo",
          "text": [
            "看看能不能保留原来的严格解析模式，不动依赖它的批处理任务。",
            "See if you can keep the old strict parsing mode without changing the batch jobs that rely on it."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在上传页面试两种有效但不常见的格式，看看用户实际得到什么结果。",
            "Try uploading two valid but uncommon formats and see what users actually get back."
          ]
        },
        {
          "role": "mark",
          "text": [
            "重查那些用来说明新版「能接收更多文件」的样本，分清哪些是完整导入，哪些漏了部分字段。",
            "Recheck the samples behind the claim that the parser accepts more files. Separate full imports from ones that dropped fields."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "报表流水线改成增量计算后，重跑几次结果看起来都一样。走查时你先补查什么？",
        "The reporting pipeline now calculates results incrementally, and every rerun seems to give the same result. What do you check first in the walkthrough?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "如果丢了增量计算的进度，能不能只重建受影响的分区，保住历史结果？",
            "If the incremental checkpoint is lost, can we rebuild just the affected partitions and keep the historical results?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "拿一条事后补录、归到过去日期的数据，复核之前的一致性结论。",
            "Recheck the consistency claim with a record that was entered late but belongs to an earlier date."
          ]
        },
        {
          "role": "derek",
          "text": [
            "确认迟到的数据会怎么影响月报签发，把最晚能补录的时间定下来。",
            "Find out how late data affects sign-off on the monthly report and agree on the last time it can be added."
          ]
        },
        {
          "role": "p",
          "text": [
            "查查每次重跑是不是都用了同一份中间产物，再找出哪些源数据获准用于独立核对。",
            "Check whether the reruns all reused the same intermediate artifact, then identify the source data you're allowed to use for an independent check."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "设计系统更新了下拉菜单组件。合并前，除了自动快照测试，你先加哪项检查？",
        "The design system has updated its dropdown component. Beyond automated snapshot tests, what check do you add first before merging?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "确认承诺支持哪些旧浏览器，把还没验证的组合列为待验收。",
            "Confirm which older browsers you're committed to supporting and flag the untested combinations for acceptance testing."
          ]
        },
        {
          "role": "p",
          "text": [
            "记下测试构建编号，再把获准保留的浏览器焦点记录和服务端实际收到的表单值对一下。",
            "Note the test build ID and compare the browser focus records you're allowed to keep with the form values the server received."
          ]
        },
        {
          "role": "leo",
          "text": [
            "先在一个页面换上新组件，确认其他页面还能继续用原来的。",
            "Switch one page to the new component first and make sure the other pages can still use the old one."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在应用里的实际表单上只用键盘选一项，看看提交的是不是选中的值。",
            "In a real form in the app, use only the keyboard to select an option and check that the selected value gets submitted."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队想让静态检查从只报提醒改成能拦合并，同时清理已有告警。你先提什么建议？",
        "Static analysis currently flags issues without blocking merges. The team wants those warnings to block merges while it clears the backlog. What do you suggest first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "查查告警清单是不是把生成的代码和手写的代码算在了一起。",
            "Check whether the findings list lumps generated code together with handwritten code."
          ]
        },
        {
          "role": "leo",
          "text": [
            "先让检查拦新改动，让现有分支上的日常修复还能继续合并。",
            "Apply the blocking rule to new changes first so routine fixes on existing branches can still merge."
          ]
        },
        {
          "role": "lena",
          "text": [
            "按告警类型比一比能少多少返工、要花多少工夫修，先保留最划算的规则。",
            "For each kind of warning, compare the rework it prevents with the effort to fix it, and prioritize the rules with the biggest payoff."
          ]
        },
        {
          "role": "derek",
          "text": [
            "给每个仓库定清楚什么时候开始拦、什么情况会拦，再提前告诉维护者。",
            "Spell out when blocking starts for each repo and what will block a merge, then let maintainers know in advance."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队准备停用旧日志检索工具。迁移报告说常用查询都迁好了，但夜班同事还是不放心。你先查什么？",
        "The team is planning to retire the old log search tool. The migration report says all the common queries were moved, but the night shift isn't convinced. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用夜班测试账号在新工具里跑一条典型的排障查询，看看能不能看到所需时段的日志。",
            "Use a night-shift test account to run a typical troubleshooting query in the new tool and see if it returns logs for the time window you need."
          ]
        },
        {
          "role": "p",
          "text": [
            "把获准查看的迁移清单和夜班自己维护的排障记录对一下，找出他们确实用过但还没迁的查询。",
            "Compare the migration list you're allowed to see with the night shift's own troubleshooting notes and find queries they actually used that weren't moved."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问夜班哪些查询少了不行，哪些只是在旧界面用惯了，再决定投入多少维护时间。",
            "Ask the night shift which queries they can't do without and which they use out of habit in the old interface, then decide how much maintenance time to spend."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看看判断哪些查询算「常用」的采样时段有没有覆盖夜班和月末，再按原来的标准重算覆盖率。",
            "Check whether the sample behind the “common queries” list covered night shifts and month-end, then recalculate coverage using the original criteria."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "开发环境现在要多装一个本地服务。评审安装脚本时，你先做什么？",
        "The development setup now needs another local service. What do you do first when reviewing the setup script?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "写清支持哪些开发环境，并定一项初始化完成后的验收检查。",
            "List the supported development environments and one check for a completed setup."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在干净的开发环境里照文档操作，从克隆仓库做到第一次跑测试。",
            "Follow the docs from cloning the repository to the first test run in a clean development environment."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找出启动项目最少需要哪些服务，给不依赖新服务的任务留个简化入口。",
            "Identify the minimum services needed to start the project, and keep a simpler way to run tasks that don’t need the new service."
          ]
        },
        {
          "role": "lena",
          "text": [
            "弄清有多少开发者实际需要新服务，再决定默认安装还是按需安装。",
            "Find out how many developers need the service before deciding whether to install it by default or make it optional."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "定时评分程序跳过了几个作业，但下游还没报错。你先做什么？",
        "A scheduled scoring program skipped several jobs, but nothing downstream has reported an error. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "提交一个可追踪的测试作业，看看下游现在能不能读到结果。",
            "Submit a traceable test job and see whether downstream systems can read its result now."
          ]
        },
        {
          "role": "mark",
          "text": [
            "检查日处理量有没有把跳过的作业也算成完成。",
            "Check whether the daily processing figures count skipped jobs as completed."
          ]
        },
        {
          "role": "derek",
          "text": [
            "找出依赖本轮分数的下游批次，说明哪些输出要等复核。",
            "Identify the downstream batches that depend on this run’s scores and say which outputs need to wait for verification."
          ]
        },
        {
          "role": "p",
          "text": [
            "在授权范围内记下被跳过的作业编号，对照排程记录和输入到达记录。",
            "Keep the skipped job IDs you’re authorized to retain and compare the scheduling and input arrival records."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "测试团队想把共享测试数据换成各分支自己的临时数据。你先问什么？",
        "The test team wants to replace shared test data with temporary data for each branch. What do you ask first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "比较失败率时，测试顺序和同时运行的分支数一样吗？",
            "When comparing failure rates, did we keep the test order and the number of branches running at once the same?"
          ]
        },
        {
          "role": "leo",
          "text": [
            "能不能先迁一套测试，给需要共享参考数据的测试留个单独的入口？",
            "Could we move one suite first and keep a separate way to run tests that need shared reference data?"
          ]
        },
        {
          "role": "p",
          "text": [
            "能不能对照分别记录的数据创建日志和测试运行日志，查有没有用错数据版本？",
            "Can we compare separate fixture creation and test run logs to see whether the wrong data version was used?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "分支之间少互相干扰，值不值得各分支多维护一套测试数据？",
            "Would fewer conflicts across branches make up for the extra work of maintaining test data on each branch?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "渲染出来的小样看着正常，但长视频导出时偶尔会少最后几秒。你先做什么？",
        "Short test renders look fine, but long exports sometimes lose the last few seconds. What do you do first?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "只交付已验证过的时长，并告诉编辑团队什么时候复测。",
            "Limit delivery to verified durations and tell the editors when you’ll retest."
          ]
        },
        {
          "role": "p",
          "text": [
            "获准后，把任务编号、时间码和独立的媒体检测结果对起来，找出一个可复查的案例。",
            "With approval, match job IDs and timecodes against independent media checks and flag a case others can verify."
          ]
        },
        {
          "role": "lena",
          "text": [
            "看看哪些项目最依赖长视频导出，再决定先查哪个场景。",
            "Find out which projects depend most on long exports, then decide what to check first."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用当前发布版导出一条合成长视频，在播放器里确认能不能播到最后一帧。",
            "Export a long synthetic clip in the current release and see whether the player can reach the final frame."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "分片策略上线后，常见的读查询快了，但新租户还是挤在同一个分片。你先查什么？",
        "After a sharding change, common reads are faster, but new tenants still cluster on one shard. What do you check first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "找到给新租户分配分片的模块，看看能不能只改分配规则，不迁已有租户。",
            "Find the module that assigns new tenants to shards and check whether the rule can change without moving existing tenants."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用获准的合成负载测一测，新租户在当前热点分片上读写各要等多久。",
            "Use an approved synthetic workload to measure how long new tenants wait for reads and writes on the current hot shard."
          ]
        },
        {
          "role": "mark",
          "text": [
            "按分片和租户入驻时长重算提速数据，看看哪些租户的查询变快了。",
            "Recalculate the speedup by shard and by how long tenants have been on the system to see who benefited."
          ]
        },
        {
          "role": "lena",
          "text": [
            "看看下一批入驻的团队里谁最受影响，再比较重新分配和扩容的代价。",
            "Identify the incoming teams most affected, then compare the costs of reassigning tenants and adding capacity."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "两支团队要共同维护 Protobuf 定义，分工会只有十分钟。你先确认什么？",
        "Two teams will share ownership of Protocol Buffer definitions. You have ten minutes to agree on responsibilities. What do you confirm first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "之前用哪些语言和生成器版本做兼容性检查，交接后要复验哪一项。",
            "Which language and generator versions the old compatibility checks used, and which one needs retesting after handoff."
          ]
        },
        {
          "role": "derek",
          "text": [
            "谁批准不兼容变更、怎么通知受影响的调用方，以及按什么标准验收。",
            "Who approves breaking changes, how affected callers are notified, and what’s required for sign-off."
          ]
        },
        {
          "role": "p",
          "text": [
            "在哪查变更提案和获准保留的历史描述符，出问题时怎么查到对应版本。",
            "Where to find proposals and historical descriptors approved for retention, and how to trace a version when something goes wrong."
          ]
        },
        {
          "role": "leo",
          "text": [
            "哪些跨团队接口必须保持稳定，哪些内部类型可以各自演进。",
            "Which interfaces must stay stable across teams and which internal types can evolve independently."
          ]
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
          "role": "p",
          "text": [
            "保留获准留存的测试时间线，对照容器管理器事件和进程实际启动记录。",
            "Keep the test timeline you’re authorized to retain and compare container manager events with the process startup records."
          ]
        },
        {
          "role": "leo",
          "text": [
            "在测试环境只改一个实例的探针设置，确认其他实例不受影响。",
            "Change the probe on one staging instance and verify that the other instances are unaffected."
          ]
        },
        {
          "role": "alex",
          "text": [
            "首个实例一就绪，就从服务入口发一条合成请求，看看能不能成功。",
            "Send a synthetic request through the service entry point as soon as the first instance is ready and see if it succeeds."
          ]
        },
        {
          "role": "derek",
          "text": [
            "对照部署方的重启和就绪要求，写清哪些启动方式已验收，哪些还没覆盖。",
            "Check the deployment requirements for restarts and readiness, and list which startup scenarios have and haven’t been verified."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部 RPC 工具统一了默认超时，但既有长任务，也有交互式请求。你建议先谈什么？",
        "An internal RPC tool now uses one default timeout for both long jobs and interactive requests. What do you bring up first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "长任务能不能改成异步提交、另查状态，交互请求照旧？",
            "Could we submit long jobs asynchronously and check their status separately without changing the interactive path?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "对两类调用方来说，等待和重试各有什么代价？有必要共用一个默认值吗？",
            "What does waiting and retrying cost each group, and do they really need the same default?"
          ]
        },
        {
          "role": "derek",
          "text": [
            "分别写明两类请求能承诺的响应时限，以及超时后谁负责跟进。",
            "State the response time you can commit to for each group and who follows up after a timeout."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查设定默认值用的时延分布，看有没有算进最慢的那批长任务。",
            "Check whether the latency distribution used to choose the default included the slowest long jobs."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "代码生成工具通过了团队评测，但新同事说，生成的项目在干净环境里跑不起来。你先做什么？",
        "A code generator passed the team’s evaluation, but new hires say the projects it generates won’t run in a clean environment. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在干净的测试环境里生成一个项目，从装依赖做到第一次启动，看看卡在哪。",
            "Generate a project in a clean test environment, then go from installing dependencies to the first launch and see where it gets stuck."
          ]
        },
        {
          "role": "p",
          "text": [
            "把获准查阅的生成批次记录和测试机单独记录的依赖安装结果对起来，看看失败前两边各发生了什么。",
            "Compare the generation batch records you’re allowed to see with the dependency installation results recorded separately on the test machine. See what happened on each side before the failure."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问哪些团队依赖这些模板、出了问题总是谁来收尾，再决定先修哪个模板。",
            "Ask which teams rely on the templates and who keeps fixing the generated projects, then decide which template to fix first."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查原评测有没有预装依赖、用的是哪个模板版本，再按同样的标准在干净环境里补测。",
            "Check which template version the original evaluation used and whether dependencies were preinstalled. Then apply the same pass criteria in a clean environment."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "报销网站改了附件上传界面。上线评审只剩二十分钟，你先做什么？",
        "The expense portal has redesigned its attachment uploader. With twenty minutes left in the release review, what do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "全程用键盘，从选文件做到提交，看看出错后能不能不用鼠标继续。",
            "Use the keyboard from file selection through submission and see if you can recover from an error without a mouse."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认切回旧上传界面后，带附件的草稿还能继续编辑。",
            "Check that drafts with attachments can still be edited after switching back to the old uploader."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问报销人更需要批量上传还是清楚的错误提示，把剩下的时间用在他们更需要的那项上。",
            "Ask people submitting expenses whether bulk upload or clearer error messages would help more, and spend the remaining time on that."
          ]
        },
        {
          "role": "derek",
          "text": [
            "分别列出用键盘、触屏和鼠标验证过的操作，跟发布负责人定哪些能随这次更新上线。",
            "List what has been verified by keyboard, touchscreen, and mouse, then agree with the release owner on what can ship."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "课程视频预览里的字幕正常，但学员下载后看不到字幕。你先查什么？",
        "Captions look right in a course preview, but learners can’t see them in downloaded videos. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "查字幕验收有没有测下载版，还是只测了网页播放器。",
            "Check whether the caption sign-off covered downloads or just the web player."
          ]
        },
        {
          "role": "derek",
          "text": [
            "告诉授课团队目前验证了哪种观看方式，以及什么时候更新下载指引。",
            "Tell instructors which viewing method is verified and when the download guidance will be updated."
          ]
        },
        {
          "role": "p",
          "text": [
            "记下课程版本和获准查看的样例，再对照字幕交付清单和下载文件清单。",
            "Record the course version and the sample you’re allowed to inspect, then compare the caption delivery list with the files included in the download."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用学员测试账号下载一段视频，打开后看看字幕菜单里有什么。",
            "Download a clip with a learner test account and see what appears in the caption menu."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "外部团队建议用现成组件替换预约日历，并做了本地化演示。你先问什么？",
        "An outside team proposes replacing the booking calendar with an off-the-shelf component and shows how it handles localization. What do you ask first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "如果撤掉这个组件，用户还能在原来的页面上修改已有预约的日期和时段吗？",
            "If we remove the component, can users still change the date and time of an existing booking on the original page?"
          ]
        },
        {
          "role": "p",
          "text": [
            "能不能拿一份独立维护的工作日历，核对演示里哪些日期能约？",
            "Can we check the dates available in the demo against a separately maintained calendar of working days?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "用户最费劲的是看懂日期、选时段，还是弄清当地哪天不营业？",
            "Is the hardest part for users reading dates, picking a time, or knowing about local closures?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "演示用了哪些语言和地区组合？有没有测跨月和每周起始日不同的情况？",
            "Which language and region combinations did the demo cover? Did it test month boundaries and calendars that start the week on different days?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "阿拉伯语结账页的按钮之前挤在一起，今早的截图看起来正常。例会前你先查什么？",
        "Buttons on the Arabic checkout page used to crowd together. This morning’s screenshot looks fine. What do you check before stand-up?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "查获准查看的记录，把旧截图对应的页面版本和发布时间对起来，看看是更新后变了，还是两次看的不是同一页。",
            "Use the records you’re allowed to see to match the old screenshot’s page version with the release time. Check whether an update changed the page or the screenshots show different pages."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问遇到按钮挤在一起的阿语顾客，是还能付完款，还是不得不换设备或放弃。先处理没法结账的情况。",
            "Ask Arabic-speaking shoppers who saw the crowded buttons whether they could still pay, had to switch devices, or gave up. Prioritize cases where checkout was blocked."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在一台常见的手机上调大字号，走到提交这一步，看看付款和返回按钮还分不分得清。",
            "Increase the text size on a typical phone and go through checkout to the submission step. See whether Pay and Back are still distinct."
          ]
        },
        {
          "role": "derek",
          "text": [
            "在发布单上分开列出复验过和还没测的屏幕尺寸，不凭一张截图验收。",
            "Separate rechecked screen sizes from untested ones on the release ticket rather than signing off on a single screenshot."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "账户页加了高对比度主题，团队对效果有不同看法。你会做哪项复查？",
        "The account page has a new high-contrast theme, and the team disagrees on how well it works. What would you recheck?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在当前版本打开高对比度主题，从余额页切到交易明细，看看键盘焦点是不是一路都看得清。",
            "Turn on high contrast in the current version and move from balance to transactions to see if keyboard focus stays visible."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查之前的可读性测试是不是只测了正文，再用同样的标准补测禁用按钮和提示。",
            "Check whether the earlier readability test covered only body text, then use the same criteria on disabled buttons and notices."
          ]
        },
        {
          "role": "lena",
          "text": [
            "了解低视力用户用的是站内主题还是系统设置，再决定哪种支持更值得继续投入。",
            "Find out whether users with low vision rely on the site theme or system settings before deciding which support deserves more effort."
          ]
        },
        {
          "role": "leo",
          "text": [
            "查默认主题更新后，高对比度主题能不能独立保留，还是会被新样式覆盖。",
            "Check whether the high-contrast theme stays intact when the default theme changes or gets overridden by the new styles."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "两位志愿者要接手西语界面，交接文档只能再加一页。你会写什么？",
        "Two volunteers are taking over the Spanish interface. You can add one page to the handoff. What goes on it?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "谁复核服务条款和账单文案，哪些页面没复核就不能标为西语版已发布。",
            "Who reviews the terms and billing copy, and which pages must not be marked as published in Spanish until that review is done."
          ]
        },
        {
          "role": "p",
          "text": [
            "原文改动记录和译文评审记录分别在哪、谁能看、各保留多久。",
            "Where the source change history and translation reviews are kept, who can read each, and how long each is kept."
          ]
        },
        {
          "role": "leo",
          "text": [
            "缺哪些词条会让用户找不到确认入口，以及怎么安全地显示原文。",
            "Which missing strings would hide the confirmation step and how to fall back to the original text safely."
          ]
        },
        {
          "role": "mark",
          "text": [
            "术语表是按哪个产品版本定的，以及产品改名后要复核哪些示例。",
            "Which version the glossary was based on and which examples to recheck after the product rename."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "移动端设置页要调整屏幕阅读器的朗读顺序。发布前还能多测一次，你测什么？",
        "A mobile settings page is changing the order in which a screen reader reads items. You have time for one extra test before release. What do you test?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "在测试设备上只撤回朗读顺序的改动，确认不用回退整版，也仍能用读屏完成一项设置。",
            "On a test device, undo only the reading-order change and check that someone using a screen reader can still complete a settings task without rolling back the whole release."
          ]
        },
        {
          "role": "alex",
          "text": [
            "从通知设置进入子菜单再返回，听听焦点回到了哪个控件。",
            "Enter a notification submenu and return, listening for which control gets focus now."
          ]
        },
        {
          "role": "derek",
          "text": [
            "复查发布说明草稿里列的设备和系统版本，确认哪些可以写进最终版。",
            "Recheck the devices and OS versions listed in the draft release notes and confirm which ones can be named."
          ]
        },
        {
          "role": "p",
          "text": [
            "把测试设备上获准留存的朗读记录和另行写下的预期顺序对照，记下差异。",
            "Compare the screen reader recording you’re allowed to keep from the test device with the separately written expected order, and note any differences."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "产品只能长期维护一种帮助形式：图文步骤、短视频或交互演示。你会从哪儿着手？",
        "The product can maintain only one help format long term: illustrated instructions, short videos, or interactive demos. Where do you start?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "看看谁靠哪种形式独立完成了任务，撤掉一种后谁就得不到帮助了。",
            "Find who completed a task independently with each format and who would lose access to help if it went away."
          ]
        },
        {
          "role": "derek",
          "text": [
            "列出哪些帮助形式已经承诺给客户，标出哪些变动必须通知他们。",
            "List which help formats customers have been promised and flag any changes they need to hear about."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查现有比较用的是任务完成数还是页面访问量，不把两种数混在一起。",
            "Check whether the comparison counts completed tasks or page views, and keep those numbers separate."
          ]
        },
        {
          "role": "leo",
          "text": [
            "先查换了帮助形式后，软件内的帮助按钮和旧链接还能不能用。",
            "First check that in-app help buttons and old links would still lead somewhere after the switch."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "工单系统上线自动分类后，看板上的人工转派少了，夜班却说复杂工单更晚到手。你先查什么？",
        "After the ticket system began classifying tickets automatically, the dashboard showed fewer manual transfers. But the night shift says complex tickets arrive later. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在测试环境提交一张可能归入多个类别的工单，计时到接班人能在队列里看到它。",
            "In the test environment, submit a ticket that could fit several categories and time how long it takes to show up in the incoming shift’s queue."
          ]
        },
        {
          "role": "p",
          "text": [
            "在授权范围内，对照路由记录和接收队列单独记录的入队事件，分清是派错了队，还是派对了但到得晚。",
            "With approved access, compare routing logs with arrivals recorded independently by the receiving queue. Check whether tickets went to the wrong queue or arrived late in the right one."
          ]
        },
        {
          "role": "lena",
          "text": [
            "比较白班省下的分拣时间和夜班承担的等待、返工，再决定哪些类别要改回人工分派。",
            "Weigh the sorting time the day shift saves against the night shift’s waiting and rework before deciding which categories to take out of automatic routing."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查「转派」有没有漏算自动改队列，也查总平均数是不是掩盖了复杂工单的情况。",
            "Check whether the transfer count leaves out automatic queue changes and whether the overall average hides what happens to complex tickets."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "开源项目想加一个给新手用的反馈模板。讨论快结束了，你想先补什么？",
        "An open-source project wants a feedback template for first-time contributors. The discussion is almost over. What do you add first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在测试仓库里照模板提交一次，看看第一次来的人可能在哪一栏不知道怎么填。",
            "Submit feedback through the template in a test repository and see which field would stump a first-time contributor."
          ]
        },
        {
          "role": "leo",
          "text": [
            "留一个不用模板也能提交反馈的入口，免得模板加载失败就没法提问。",
            "Keep a way to submit feedback without the template in case the form doesn’t load."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问维护者最常来回追问什么，只把确实能省掉追问的字段设为必填。",
            "Ask maintainers what they most often have to follow up on and require only what saves a round of questions."
          ]
        },
        {
          "role": "derek",
          "text": [
            "写清维护者能承诺的回复时间，不把提交成功说成已经有人接手。",
            "State how soon maintainers can commit to replying without suggesting that submission means someone has taken it on."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新同事照安装文档操作，示例却打不开，而文档的自动检查全通过了。你先查什么？",
        "A new hire follows the setup guide but can’t open the example, even though all the automated checks passed. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "查自动检查只是确认命令跑得起来，还是也确认示例真能打开。",
            "Check whether the test merely ran the commands or also verified that the example opened."
          ]
        },
        {
          "role": "derek",
          "text": [
            "弄清哪些步骤已经验证，哪些得等示例修好。先告诉下一批新人何时能收到复核结果，不先承诺修好日期。",
            "Find out which steps are verified and which need a working example. Tell the next group when they’ll hear back with the results, without promising a fix date yet."
          ]
        },
        {
          "role": "p",
          "text": [
            "记下获准保留的安装输出和文档版本，再和示例文件本身的发布日期对照。",
            "Record the setup output you’re allowed to keep and the guide version, then compare them with the date the example file was released."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在一台从没装过这套工具的测试电脑上从头做一遍，看看示例打不开前最后走通了哪一步。",
            "Start from step one on a test computer that’s never had the tools installed. See which step works just before the example fails to open."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "一个代码编辑器扩展号称能让团队少写一半重复配置。负责人请你提一个问题，你问什么？",
        "A code editor extension claims it can cut the team’s repetitive configuration work in half. The team lead asks you to raise one question. What do you ask?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "卸载扩展后，还能用普通编辑器打开并修改它生成的配置吗？",
            "After uninstalling the extension, can we still open and edit the configuration it generated in a regular editor?"
          ]
        },
        {
          "role": "p",
          "text": [
            "能不能独立计时做一次实际配置，核对扩展宣称省下的时间？",
            "Can we check the claimed time savings against a real setup that someone times independently?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "省下时间的是每周都开新项目的人，还是只需要配置一次的人？",
            "Who saves time: people who start new projects every week, or people who only need to set things up once?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "演示既算了首次配置，也算了修改已有项目，还是只算了最快的那一种？",
            "Did the demo include both first-time setup and changes to an existing project, or only the faster of the two?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "开源项目的下载页一度给错了安装包。现在链接看起来修好了，维护者准备发公告。你先做什么？",
        "An open-source download page briefly offered the wrong installer. The links appear fixed, and maintainers are preparing a notice. What do you do first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "记下获准留存的错误文件名和时间，对照发布清单，查是链接指错了还是文件放错了。",
            "Record the wrong filename and time if you’re authorized to keep them, then check the release inventory to see whether the link pointed to the wrong file or the wrong file was uploaded."
          ]
        },
        {
          "role": "lena",
          "text": [
            "弄清拿错包的人是要重装，还是只要换个文件，把公告重点放在最管用的补救办法上。",
            "Find out whether affected users need to reinstall or just replace a file, and lead the notice with the most useful remedy."
          ]
        },
        {
          "role": "alex",
          "text": [
            "从项目首页按用户平常的路径下载，看看各个系统现在分别会拿到哪个文件。",
            "Start from the project homepage and follow the usual download path to see which file users now get on each operating system."
          ]
        },
        {
          "role": "derek",
          "text": [
            "公告只确认复验过的下载入口，其他入口注明什么时候再核对。",
            "In the notice, confirm only the download links you’ve rechecked and say when you’ll check the others."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "工具改成自动格式化后，评审会上却发现改动更难看懂了。你先复查什么？",
        "A tool now formats files automatically, but the changes are harder to follow in review. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "请没参与这次改动的同事打开当前评审页，看看能不能找到真正改变程序行为的那一行。",
            "Ask someone who wasn’t involved to open the current review and identify the line that actually changes behavior."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看看「评审变快了」的试用结论是不是只来自小改动，再选一个跨多个文件的改动复测。",
            "Check whether the claim of faster reviews came only from trials with small edits, then retest with a change that spans several files."
          ]
        },
        {
          "role": "lena",
          "text": [
            "比较作者省下的排版时间和评审人多花的时间，再定保留哪些默认设置。",
            "Weigh the formatting time authors save against the extra time reviewers spend before deciding which defaults to keep."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认能不能先只对新文件启用自动格式化，旧文件的修改仍照常评审。",
            "Check that automatic formatting can apply to new files only while existing files can still be reviewed as before."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "开源工具要换维护者，发布流程只能再留一张交接卡。你会写什么？",
        "An open-source tool is changing maintainers. There’s room for one more release handoff card. What do you put on it?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "每个平台的安装包由谁验，缺哪项检查就不能宣布发布。",
            "Who checks the installer for each platform, and which checks can’t be skipped before announcing the release."
          ]
        },
        {
          "role": "p",
          "text": [
            "构建结果和独立的安装检查记录分别在哪，获准访问的接手人能查多久。",
            "Where to find the build results and the separate installation check records, and how long authorized incoming maintainers can access them."
          ]
        },
        {
          "role": "leo",
          "text": [
            "发布服务停了，用户到哪里还能下载上一版，备用入口由谁维护。",
            "How users can still get the previous version if the release service goes down, and who maintains that fallback."
          ]
        },
        {
          "role": "mark",
          "text": [
            "上次安装检查通过的是哪些系统版本，升级构建工具后要先复查什么。",
            "Which OS versions passed last time and what to recheck first after upgrading the build tool."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队把新人指引做成了交互教程，迎新前只来得及再测一次。你怎么用这次机会？",
        "The team turned its new-hire guide into an interactive tutorial. There’s time for one more test before orientation. How do you use it?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "关掉交互教程，看做到一半的人能不能靠纸面指引接着做。",
            "Turn off the interactive tutorial and see whether someone halfway through can pick up where they left off using the written guide."
          ]
        },
        {
          "role": "alex",
          "text": [
            "请没看过教程的人从邮件链接开始，看看能不能不求助就做完第一个练习。",
            "Ask someone who hasn’t seen it to start at the email link and see if they can finish the first exercise without help."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先确认教程末尾标为迎新当天必交的练习确实能提交，再定迎新安排。",
            "Before finalizing orientation, check that the exercises marked as due that day at the end of the tutorial can actually be submitted."
          ]
        },
        {
          "role": "p",
          "text": [
            "请观察员独立记下练习完成的时间，再和教程自己的完成记录核对。",
            "Have an observer note completion times independently, then compare them with the tutorial’s completion records."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "旧代码示例库每月还得维护，但新教程已经有自己的示例。你先提什么建议？",
        "The old code sample library still needs monthly maintenance, but the new tutorials have samples of their own. What’s your first recommendation?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "找出仍在帮人解决问题的旧示例，先迁这些，再考虑停掉其余示例的维护。",
            "Find the old examples people still use to solve problems. Move those first, then consider retiring the rest."
          ]
        },
        {
          "role": "derek",
          "text": [
            "查之前答应培训伙伴维护到哪天，提前约好换链接和验收的日期。",
            "Confirm how long you promised to maintain the samples for training partners, then agree in advance on when to switch and verify the links."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查旧库的访问量有多少来自读者，有多少是自动检查链接产生的。",
            "Check how much of the old library’s traffic comes from readers rather than automatic link checks."
          ]
        },
        {
          "role": "leo",
          "text": [
            "给仍被引用的示例保留稳定地址，确认用旧工具的人也还有可下载的版本。",
            "Keep stable links for samples that are still cited, and check that users of older tools can still download a version."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "恢复演练报告写着「备份已恢复」。项目组想知道的是，上周的协作文档还能不能接着编辑。你先补查什么？",
        "The recovery drill report says the backup was restored. Project teams want to know whether they can keep editing last week’s shared documents. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用普通测试成员账号打开恢复后的文档，改一行，再看另一个账号能不能看到改动。",
            "Open a restored document with a standard test member account, edit one line, and see whether a second account receives the change."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照获准查看的备份清单和恢复端独立生成的版本记录，查恢复的是不是正确的版本。",
            "Compare the backup manifests you’re allowed to see with version records generated independently at the restore destination. Check whether the right version was restored."
          ]
        },
        {
          "role": "lena",
          "text": [
            "分清哪些团队必须马上恢复共同编辑，哪些只要能读旧档，再分配恢复资源。",
            "Find out which teams need to edit together right away and which only need to read old documents, then allocate recovery effort accordingly."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查报告里的「已恢复」是指文件在、能打开，还是编辑后能同步。",
            "Check whether “restored” in the report means the file exists, opens, or can sync edits."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "会议系统将把预约同步到共享日历。试点开始前，你先做什么？",
        "The meeting tool will sync bookings to a shared calendar. What do you do first before the pilot starts?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用普通参会人的账号接受邀请，再给会议改期，看两个系统显示的时段是否一致。",
            "Use a regular attendee account to accept and then reschedule a meeting. See whether both systems show the same time slot."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认关闭同步后，已预约的会议仍能在原系统里修改，也不会留下重复邀请。",
            "Check that turning off sync still lets you change existing meetings in the original tool without leaving duplicate invitations."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问协调员更常漏掉改期通知还是取消通知，试点先做更值得解决的那一类。",
            "Ask coordinators which notices they miss more often, reschedules or cancellations, and focus the pilot on the more pressing need."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和试点团队说清楚，这轮支持哪些日历和预约类型，哪些暂不承诺。",
            "Agree with the pilot team on which calendars and booking types you’ll support this round and which you won’t commit to yet."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "报销软件显示发票已发给财务，但财务的收件箱里没有。你先做什么？",
        "The expense app says it sent an invoice to Finance, but the invoice isn’t in Finance’s inbox. What do you do first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "查清「已发送」是指已排队、已传输，还是接收方已收下。",
            "Find out whether “sent” means queued, transferred, or accepted by the receiving system."
          ]
        },
        {
          "role": "derek",
          "text": [
            "告诉报销人什么时候能确定要不要重交，先别让同一张发票走两遍流程。",
            "Tell the person who submitted the invoice when you’ll know whether they need to send it again, so it doesn’t go through twice."
          ]
        },
        {
          "role": "p",
          "text": [
            "在权限范围内记下单号和时间，核对报销系统的发送记录和财务自己的收件清单。",
            "If you have permission, note the reference number and time, then compare the expense app’s send log with Finance’s own intake records."
          ]
        },
        {
          "role": "alex",
          "text": [
            "提交一张测试发票，用普通财务账号看看现在能不能在待处理列表里找到它。",
            "Submit a test invoice and see whether it now appears in the pending list for a regular Finance account."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "文档工具要接入新的电子签署服务。厂商演示得很顺利，你先追问什么？",
        "A document tool is adding a new e-signature service. The vendor demo went smoothly. What do you ask first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "停用新服务后，能不能分别取出已签署的文件和没签完的草稿，继续处理？",
            "If we turn off the new service, can we retrieve signed files and unfinished drafts separately and keep working with both?"
          ]
        },
        {
          "role": "p",
          "text": [
            "有没有独立的收件回执，能核对厂商演示的签署完成时间？",
            "Is there an independent receipt we can use to check when the vendor says signing was completed in the demo?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "现有流程更耽误时间的是等签字，还是找回已签好的文件？新工具解决的是哪一个？",
            "What takes longer today: waiting for signatures or finding signed documents? Which problem does the new tool solve?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "演示里算签署用时，包含多人依次签署和退回修改的情况吗？",
            "Did the demo timing include documents that needed several people to sign in order or were sent back for edits?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "昨晚仓储系统和网店的库存数对不上，今早又一致了。开店前你先查什么？",
        "The warehouse system and online store showed different stock counts last night. This morning they match. What do you check first before opening?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "在权限范围内，对照分别记录的仓库盘点数据和网店更新时间，弄清差异从什么时候开始。",
            "Using records you’re authorized to see, compare the warehouse stock counts with the independently recorded store update times to see when the gap began."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问店员哪些畅销品最可能受影响，今天优先人工核对这些商品。",
            "Ask store staff which popular items are most likely affected and focus today’s manual checks on those."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在测试店买一件只剩一件库存的商品，看看两个系统现在会不会都扣减库存。",
            "Place an order in the test store for an item with one unit left and see whether both systems update the count."
          ]
        },
        {
          "role": "derek",
          "text": [
            "告诉门店哪些商品可以照常接单，哪些得等库存数量核实后再恢复接单。",
            "Tell the store which items it can still take orders for and which ones need a stock check before orders resume."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服现在可以一键把聊天转成工单。操作省了一步，但接手人还是常问同一个问题。你先查什么？",
        "Support can now turn a chat into a ticket in one click. It saves a step, but the agent who takes over often asks the same question. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "建一条测试工单，再打开接手人看到的页面，看看有哪些信息传过去了。",
            "Create a test ticket and open it as the agent taking over. See which information actually made it into their view."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查「节省一分钟」的计时是到建单就结束，还是也算了接手人补问的时间。",
            "Check whether the timing behind “one minute saved” stopped at ticket creation or included the next agent’s follow-up questions."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问两个班次哪种重复工作更费时间：手动整理对话，还是接手时再问一遍。",
            "Ask both shifts which takes longer: summarizing chats by hand or asking the same question again at handoff."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认关闭自动建单后，人工建单时仍能附上对话编号，方便接手人查找。",
            "Check that manually created tickets can still include the chat reference for the next agent if automatic ticket creation is turned off."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "表单和通讯录换了连接方式，接下来由下一班维护。你会补哪条交接说明？",
        "The next shift will maintain a new connection between a form and an address book. What do you add to the handoff?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "写明由谁确认新提交和地址修改都通过，以及哪项没核实就不能对外宣布切换完成。",
            "Name who checks new submissions and address changes, and what must be verified before announcing that the switch is complete."
          ]
        },
        {
          "role": "p",
          "text": [
            "写明申请记录和通讯录变更记录各在哪儿查、谁能查、各保留多久。",
            "Say where to find the form submissions and address book changes, who can access each set of records, and how long each is kept."
          ]
        },
        {
          "role": "leo",
          "text": [
            "说明连接中断时怎么暂存新提交的表单，恢复后怎么按提交顺序补进去。",
            "Explain how to hold new submissions during an outage and add them in order once the connection is back."
          ]
        },
        {
          "role": "mark",
          "text": [
            "写明上次测同步延迟时的提交量，以及换了连接后什么时候重测。",
            "Record the submission volume when the old sync delay was measured and when to measure it again after the switch."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "合作伙伴正把客户资料导入新平台，验收前还能多做一次测试。你会测什么？",
        "A partner is importing customer records into a new platform. There’s time for one more test before sign-off. What do you test?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "用测试资料演练撤销一批导入，确认原有联系人不会被一起删掉。",
            "Use test data to undo one import batch and check that existing contacts aren’t deleted along with it."
          ]
        },
        {
          "role": "alex",
          "text": [
            "让客服按平时的方式查找一条测试资料，看姓名和电话号码现在是不是都好找。",
            "Have Support look up a test record the way they normally would and see whether both the name and phone number are easy to find."
          ]
        },
        {
          "role": "derek",
          "text": [
            "核实哪些字段能导入、重复资料怎么处理，再和合作方约定的验收范围对照。",
            "Check which fields can be imported and how duplicates are handled against what the partner agreed to accept."
          ]
        },
        {
          "role": "p",
          "text": [
            "把导入结果和事先独立整理的测试资料清单对一遍，记下哪些记录对不上。",
            "Compare the import results with a test data list prepared separately beforehand, and note which records don’t match."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "一家网店要在月底停用把订单转到会计软件的插件。你的第一条建议是什么？",
        "At the end of the month, an online store will retire the plugin that sends orders to its accounting software. What do you recommend first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "先问会计需要实时同步，还是每天有一份能对账的订单表就够，别照原样重做插件。",
            "Ask whether Accounting needs live sync or just a daily order list it can reconcile, rather than rebuilding the plugin as it is."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先和会计确认月底结账要用哪些订单、哪天交接数据，再把变更告诉门店。",
            "Confirm with Accounting which orders it needs for month-end close and when to hand over the data. Then tell the store what’s changing."
          ]
        },
        {
          "role": "mark",
          "text": [
            "确认估算手工导出能否替代插件时，有没有把退款和分批发货算进去。",
            "Check whether the estimate for replacing the plugin with manual exports includes refunds and split shipments."
          ]
        },
        {
          "role": "leo",
          "text": [
            "保留一种不用插件也能把已完成订单交给会计的办法，用以往账期的数据试一次。",
            "Keep a way to send completed orders to Accounting without the plugin, and test it with orders from an earlier accounting period."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "工作区访问权限改为自助申请。团队说处理更快了，客服却更常听到「找不到申请入口」。你先做什么？",
        "People can now request workspace access on their own. The team says requests are processed faster, but Support hears more often that people can’t find where to apply. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用没有工作区权限的测试账号从首页开始，试试能不能找到申请入口并提交。",
            "Start from the home page with a test account that doesn’t have workspace access. Try to find and submit the form."
          ]
        },
        {
          "role": "p",
          "text": [
            "在权限范围内，对照独立收集的匿名咨询分类和申请入口的发布记录，看看这类反馈从哪次改动开始增多。",
            "With approved access, compare independently collected categories of anonymous support requests with the release history for the application link. See which change coincided with the increase in reports."
          ]
        },
        {
          "role": "lena",
          "text": [
            "弄清谁能自己申请、谁仍需要别人代办，再决定是先改入口还是保留人工协助。",
            "Find out who can apply on their own and who still needs someone to apply for them, then decide whether to fix where people apply first or keep the assisted option."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查「处理时长」是否从提交成功才开始算，漏掉了找不到申请入口的人。",
            "Check whether the processing clock starts only after submission, leaving out people who never found the form."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "软件改了「账号恢复」页的文案，准备向更多用户开放。上线前最后一刻，你会做哪项工作？",
        "An app has rewritten its account recovery page and is about to roll it out to more users. What do you do at the last minute?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用测试账号从登录页走完恢复流程，看能不能照着现在的提示回到原来的任务。",
            "Start at the sign-in page with a test account, complete recovery, and see whether the current instructions get you back to your original task."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认撤下新版说明后，已经开始恢复账号的人还能按旧指引继续。",
            "Check that people partway through account recovery can keep going with the old instructions if the new wording is pulled."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问客服用户最常混淆哪两个选项，把文案改动集中在讲清两者的区别上。",
            "Ask Support which two options users mix up most often, then focus the rewrite on making that distinction clear."
          ]
        },
        {
          "role": "derek",
          "text": [
            "只向已验证的账号类型扩大开放，并定好什么时候复查其他类型。",
            "Expand the rollout only to verified account types, and set a time to review the rest."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "帮助中心的统计显示，在线教程的完成人数多了，但打电话说「找不到下一步」的人也多了。你先查什么？",
        "The help center’s numbers show more people finishing the online guide, but more callers also say they can’t find the next step. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "查教程是滚到页底就算完成，还是要点开下一页才算，再核对改版前后用的是不是同一个定义。",
            "Check whether finishing means scrolling to the bottom or opening the next page, and whether that definition changed in the update."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先给电话客服一条今天已经核实的指引，再约好什么时候给他们更新。",
            "Give phone support one instruction you verified today, and agree on when you’ll send an update."
          ]
        },
        {
          "role": "p",
          "text": [
            "在获准范围内，按时段对照匿名来电分类和单独保存的教程发布记录，不记来电人的信息。",
            "Within your approved access, compare anonymous call categories with the separate guide release records for the same periods, without recording caller details."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用手机从搜索结果打开教程，照现在的说明走一遍，看在哪一步找不到后续指引。",
            "Open the guide from search results on a phone and follow the current instructions to see where they leave you without a next step."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "团队在试用新的软件监控工具，供应商说告警少了四成。如果只能问一个问题，你会问什么？",
        "The team is trying a new software monitoring tool. The vendor says alerts are down 40%. If you could ask one question, what would it be?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "如果停用新工具，值班人员还能通过原有渠道发现和处理故障吗？",
            "If we turn off the new tool, can on-call staff still spot and handle incidents through their existing channels?"
          ]
        },
        {
          "role": "p",
          "text": [
            "能不能对照客服独立记录的故障，看看用户报障是不是也和告警一样减少了？",
            "Can we check Support’s separate incident records to see whether users reported fewer problems as alerts fell?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "少掉的是值班人员本来不用处理的干扰，还是别的团队仍然需要的提醒？",
            "Did we cut noise for the on-call team, or did we cut alerts that another team still needs?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "比较新旧数据时，统计的是同一批服务吗？重复告警的计数规则也一样吗？",
            "Did the old and new counts cover the same services and handle repeat alerts the same way?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "手机通知下午突然积压，现在面板显示队列已清空。交班前你先做什么？",
        "Mobile notifications suddenly backed up this afternoon. The dashboard now shows an empty queue. What do you do first before handing over?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "把获准保留的队列处理时间和测试手机独立记录的到达时间对一遍，分清哪些送达、哪些被丢弃。",
            "Compare queue processing timestamps you’re allowed to keep with receipt times logged separately on test phones, to tell which notifications arrived and which were dropped."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问客服哪些通知晚到会因为信息过时而误导用户，先处理这几类。",
            "Ask Support which notifications could mislead people if they arrive too late, and deal with those first."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在测试手机上触发一条通知，看现在是否准时收到，点开后是不是还会进到对应页面。",
            "Trigger a notification on a test phone. See whether it now arrives on time and still opens the right page when tapped."
          ]
        },
        {
          "role": "derek",
          "text": [
            "交班时只确认已核实送达的通知类型，并定好什么时候复查其余类型。",
            "At handoff, confirm only the notification types you’ve verified as delivered, and set a time to check the rest."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "搜索结果页新增了「只看可下载」筛选，但有人说现在找资料更慢了。你会怎么复查？",
        "Search has a new “Downloadable only” filter, but some people say it now takes longer to find a file. What do you check?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用一个常见的搜索词试着下载一份资料，看看用现在的筛选时，哪一步会搜不到结果。",
            "Use a common search term and try to download a file. See at what point using the current filter leaves you with no results."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对得出「搜索更快」的样本，有没有包含需要授权才能下载的资料。",
            "Check whether the sample behind the speed claim included files that require approval to download."
          ]
        },
        {
          "role": "lena",
          "text": [
            "区分找一份能用的资料就行的人和必须找指定资料的人，再决定要不要默认开启筛选。",
            "Separate users who need any usable file from those who need a specific one before deciding whether to turn the filter on by default."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认关闭筛选后，用户收藏的旧搜索链接仍会执行同一个查询。",
            "Check that old search bookmarks still run the same queries after the filter is turned off."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "夜班客服要接手监控文件导出。交接表还空着一格，你填什么？",
        "The night support shift will take over monitoring file exports. There’s one blank box on the handoff sheet. What do you put there?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "写明哪些卡住的导出必须在本班处理，以及什么时候要更新已告知客户的交付时间。",
            "Say which stuck exports need attention this shift and when to revise a delivery time already given to a customer."
          ]
        },
        {
          "role": "p",
          "text": [
            "写明导出任务记录和独立的文件生成记录分别在哪儿，以及接班人有权往前查多久。",
            "Say where to find the export job records and the separate file creation records, and how far back the next shift is allowed to look."
          ]
        },
        {
          "role": "leo",
          "text": [
            "说明自动导出停了以后，怎么用备用方式处理紧急请求，又不重复生成文件。",
            "Explain how to handle urgent requests with the fallback if automatic export stops, without generating duplicate files."
          ]
        },
        {
          "role": "mark",
          "text": [
            "写明当初定超时门槛时用的文件有多大，以及这个门槛是否还适合现在的文件大小。",
            "Note the file size used to set the old timeout and whether that limit still fits today’s files."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服工具加了交班提醒。周末班开始前还能演练一次，你会演练什么？",
        "The support tool now sends handoff reminders. You have time for one drill before the weekend shifts start. What do you test?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "暂停自动提醒，看看下一班能不能从待办列表接手还没回复的请求。",
            "Pause automatic reminders and see whether the next shift can pick up unanswered requests from the task list."
          ]
        },
        {
          "role": "alex",
          "text": [
            "交接一条测试请求，问当班的人什么时候看到提醒、点进去能不能打开原请求。",
            "Hand off a test request. Ask the person on duty when they saw the reminder and whether the link opened the original request."
          ]
        },
        {
          "role": "derek",
          "text": [
            "按周末的响应要求做一次紧急测试，确认提醒能承诺多久送达、由谁接手。",
            "Run one urgent test against the weekend response requirements to see what reminder timing you can commit to and who will take over."
          ]
        },
        {
          "role": "p",
          "text": [
            "把工具的提醒发送记录和接班人独立记下的接收时间对一遍，标出没能核实的时段。",
            "Compare the tool’s send log with receipt times the incoming shift logged separately, and mark any periods you couldn’t verify."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "公司想精简软件运行看板，现有几十张图。你的建议书首页会放什么？",
        "The company wants to cut back its software monitoring dashboards, which have dozens of charts. What goes on the first page of your proposal?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "列出哪些图真能帮负责人做决定，以及撤掉哪些图只会让大家换个地方找同一批数字。",
            "List the charts that help people make decisions and the ones whose removal would just send people elsewhere for the same numbers."
          ]
        },
        {
          "role": "derek",
          "text": [
            "标出哪些图用来核验对外服务承诺，以及撤图前要由谁同意哪种替代方案。",
            "Identify which charts support external service commitments, what would replace them, and who needs to approve the replacements before you remove them."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对看起来相似的图是在统计同一种失败，还是分别在数不该混在一起的事件。",
            "Check whether charts that look alike count the same kind of failure or different events that shouldn’t be combined."
          ]
        },
        {
          "role": "leo",
          "text": [
            "保留从故障告警找到对应服务的最短路径，确认大看板下线后这条路还能走通。",
            "Keep the shortest route from an incident alert to the affected service, and make sure it still works after the main dashboard is retired."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "手机端加了图片压缩，平均上传时间缩短了，但财务说有些票据上的小字看不清。你先做什么？",
        "Compressing images on mobile made uploads faster on average, but Finance says it can’t read the small print on some receipts. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "上传一张合成票据，用财务测试账号打开，看必填字段能不能读清。",
            "Upload a synthetic receipt, open it with a Finance test account, and check whether the required fields are readable."
          ]
        },
        {
          "role": "p",
          "text": [
            "用同一个测试编号，对照获准保留的合成原图、处理后的图片和接收方独立标出的模糊区域，找出细节是在哪一步丢的。",
            "Use the same test ID to compare the synthetic original and processed image you’re allowed to keep with the areas the receiving team independently marked as unreadable. Find the step where detail was lost."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问外勤和财务各自花在慢上传和返工上的时间，再决定哪些票据值得保留更高的清晰度。",
            "Ask field staff and Finance which costs them more time, slow uploads or rework, then decide which receipts need to stay sharper."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对提速测试有没有按网络和图片大小来测，以及小字能看清是不是通过条件。",
            "Check whether the speed test accounted for different networks and image sizes, and whether readable small print was required to pass."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "团队开始试用 IDE 里的 AI 补全，只剩一小时做验证。你先测什么？",
        "The team is trying AI autocomplete in the IDE and has one hour left to test it. What do you test first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "找一位试用者做个小改动，看看 AI 补全有没有打断他平时的操作。",
            "Watch a pilot user make a small change and see whether autocomplete interrupts their normal workflow."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认关闭 AI 补全后，编辑器和原有插件还能照常使用。",
            "Check that the editor and existing extensions still work after you turn off autocomplete."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问谁最常写重复代码，把试用时间留给最可能受益的任务。",
            "Find out who writes repetitive code most often, and spend the trial time on the tasks most likely to benefit."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和维护者约定在哪些语言、任务和权限范围内，试用结果才算通过。",
            "Agree with the maintainers on which languages, tasks, and permission levels a passing pilot would cover."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "企业搜索的 AI 回答给了引用，但点开以后不是原文对应的那一页。你先做什么？",
        "An AI answer in enterprise search cites a source, but the link opens the wrong page. What do you do first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "核对评估引用准确率时，是不是只查了文档名，没查页码。",
            "Check whether the citation accuracy test checked document names but not page numbers."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先和客服同事确认，哪些回答还是可以转给用户。",
            "Agree with Support on which answers are still safe to pass on to users."
          ]
        },
        {
          "role": "p",
          "text": [
            "保留一条获准留存的示例，把回答记录和索引指向的页码对一遍。",
            "Keep an example you have permission to retain, and compare its answer record with the page location in the index."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用普通账号再搜一遍同一句话，看链接实际打开的是哪一页。",
            "Run the same query as a regular user and see which page the link actually opens."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "图片审核供应商要停用旧模型，给了两周时间试用新版。你先问什么？",
        "An image moderation vendor is retiring its old model and offering a two-week trial of the new one. What do you ask first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "如果新版用不了，待审图片能不能先转回原来的人工审核流程？",
            "Can we move pending images to the existing manual review process if the new model is unavailable?"
          ]
        },
        {
          "role": "p",
          "text": [
            "除了供应商的报告，有没有独立的人工审核人员复核过同一批结果？",
            "Has anyone independent of the vendor reviewed the same results by hand?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "对人工审核来说，更需要加快处理，还是减少对含小语种文字的图片的误拦？",
            "What would help reviewers more: faster processing or fewer incorrect flags on images with text in less-represented languages?"
          ]
        },
        {
          "role": "mark",
          "text": [
            "新旧两版的报告用的是同样的选样标准和阈值吗？",
            "Do the old and new reports use the same rules for choosing samples and the same thresholds?"
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "一项 AI 生成的测试昨天失败了，今天没改代码却通过了。你先做什么？",
        "An AI-generated test failed yesterday but passed today without any code changes. What do you do first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "对比两次运行的输入、依赖版本和各自独立的构建记录。",
            "Compare the inputs, dependency versions, and separate build records for the two runs."
          ]
        },
        {
          "role": "lena",
          "text": [
            "先弄清这项测试是想防住哪类问题，再决定花多少时间排查。",
            "Find out what this test is meant to catch before deciding how much time to spend investigating."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在当前环境里，把这项测试涉及的用户操作实际做一遍。",
            "Try the steps the test covers as a user in the current environment."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先告诉评审一次通过还不算稳定，再约好什么时候更新结果。",
            "Tell reviewers that one pass doesn’t show the test is stable, and agree on when you’ll update them."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "代码助手让 PR 评论变少了，但维护者发现评审更花时间了。你先查什么？",
        "A coding assistant reduced the number of PR comments, but maintainers found that reviews took longer. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "陪一位评审看完手头这个 PR，看看时间现在花在哪些环节。",
            "Sit with a reviewer during a real PR review and see where the time goes."
          ]
        },
        {
          "role": "mark",
          "text": [
            "把评论条数、阅读用时和到合并为止的用时放在一起，核对各自是怎么算的。",
            "Compare how you count comments, measure reading time, and measure time to merge."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问代码作者和接手维护的人，各自少做了什么、又多做了什么。",
            "Ask the authors and maintainers which work they no longer have to do and what extra work each group picked up."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找出代码助手在哪一步介入，看看能不能只关掉那一步。",
            "Find where the assistant comes into the workflow and see whether you can switch off just that step."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "模型评测脚本要交给另一个时区的同事，来不及把手册补齐。你会先补哪一部分？",
        "You’re handing a model evaluation script to a colleague in another time zone and can’t finish the handbook in time. What do you add first?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "写清哪些分数能在交班前发布，评测失败时由谁发通知。",
            "Specify which scores can be published by handoff and who sends the update if a run fails."
          ]
        },
        {
          "role": "p",
          "text": [
            "注明获准查阅的原始评分和独立复核记录分别存在哪儿。",
            "Point the authorized colleague to the original scores and the independent review records."
          ]
        },
        {
          "role": "leo",
          "text": [
            "画清输入、运行器和评分器之间的依赖关系，并标出离线备用方案。",
            "Map the dependencies between the inputs, runner, and scorer, and show the offline fallback."
          ]
        },
        {
          "role": "mark",
          "text": [
            "注明旧分数对应的模型版本和样本版本，以及改动后要重跑哪项评测。",
            "Record the model and sample versions behind the old scores, and say what to rerun after a change."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "语音转写工具要加专业词表，演示前只来得及再测一次。你会测什么？",
        "A speech-to-text tool is adding a glossary of specialist terms. There’s time for one more check before the demo. What do you test?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "试一次词表加载失败的情况，确认不用词表也还能转写。",
            "Test what happens when the glossary fails to load, and check that basic transcription still works."
          ]
        },
        {
          "role": "alex",
          "text": [
            "新录一段行业对话，当场跑一次转写，不拿旧样片来测。",
            "Record a fresh conversation that uses industry terms and transcribe it, rather than using an old demo clip."
          ]
        },
        {
          "role": "derek",
          "text": [
            "用和演示方约好的一种语言跑一段验收样本，只准备承诺这次实测覆盖的词表范围。",
            "Run one acceptance sample in a language agreed with the demo team. Plan to make promises only about the glossary terms this test covers."
          ]
        },
        {
          "role": "p",
          "text": [
            "先请独立复核者听录音、写下听到的术语，再和转写结果对照。",
            "Have an independent reviewer listen and write down the terms they hear before comparing them with the transcript."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "AI 建议、快捷键、脚本模板这三项开发辅助功能，团队只能维护两项。你会从哪里着手提建议？",
        "The team can maintain only two developer features: AI suggestions, keyboard shortcuts, or script templates. Where would you start with your recommendation?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "问不同经验水平的开发者，哪些功能确实为他们省了时间。",
            "Ask developers with different levels of experience which features actually save them time."
          ]
        },
        {
          "role": "derek",
          "text": [
            "列出内部用户已经依赖的功能，以及停用前需要向他们承诺什么。",
            "List which features internal users already rely on and what you’ll need to commit to before removing one."
          ]
        },
        {
          "role": "mark",
          "text": [
            "检查使用统计有没有把自动加载也算成用户主动调用。",
            "Check whether the usage counts treat automatic loading as something users chose to do."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找出哪些部分能单独维护，必要时先拆开三项功能之间的依赖。",
            "Find what can be maintained separately, and untangle the dependencies between the three features if needed."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "语音留言系统开始给客服生成摘要。试点报告说能省时间，但有人发现回电号码偶尔会漏掉。你先做什么？",
        "The voicemail system now summarizes messages for Support. The pilot report says it saves time, but staff say callback numbers sometimes go missing. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "留一条带合成回电号码的测试留言，再去客服页面看看号码有没有显示。",
            "Leave a test voicemail with a synthetic callback number, then see whether the number actually shows up on the Support screen."
          ]
        },
        {
          "role": "p",
          "text": [
            "请获准的复核人员先独立听写号码，再对照转写和摘要，找出号码是在哪一步漏掉的。",
            "Have an authorized reviewer listen to the recording and write down the number before looking at the transcript or summary. Then compare all three to see where the number went missing."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问哪类留言最需要摘要、漏了号码得由谁重听，再决定哪些留言继续纳入试点。",
            "Ask which messages benefit most from summaries and who has to listen again when a number is missing, then decide which messages to keep in the pilot."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对省时的算法有没有算上重听留言和补录号码，再用原来的样本重算。",
            "Check whether the time savings include replaying messages and re-entering phone numbers, then recalculate using the original sample."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "报销表单要改版。一位同事说，只用键盘填表时，选部门这一步最费劲。你会先做什么？",
        "The expense form is being redesigned. A colleague says choosing a department is the hardest step when filling it out with just a keyboard. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "只用键盘填表并提交，记下焦点第一次跑偏的位置。",
            "Fill out and submit the form using only the keyboard. Note where focus first moves somewhere unexpected."
          ]
        },
        {
          "role": "leo",
          "text": [
            "弄清部门选择器怎么和提交接口衔接，找出能单独替换选择器的地方。",
            "Trace how the department picker connects to the submission endpoint and find a way to replace the picker on its own."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问只用键盘报销的同事：选部门卡住时，是多花点时间就能解决，还是得请人帮忙？据此决定先解决哪种障碍。",
            "Ask colleagues who file expenses with just a keyboard whether choosing a department takes longer or requires someone else’s help. Use that to decide which barrier to address first."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和财务确认这次改版必须支持哪些键盘操作，以及怎样才算通过验收。",
            "Agree with Finance on which keyboard interactions the redesign must support and what it takes to pass acceptance testing."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服工单平均结单更快了，但说西班牙语的用户反映，还是得再问一次。你先看什么？",
        "Support tickets are closing faster on average, but Spanish-speaking users say they still have to ask twice. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "看结单时长是怎么算的，确认工单重开和跨语种转接时怎么计时。",
            "Check how time to close is calculated when tickets are reopened or transferred between language queues."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和西语客服队列的负责人确认可以承诺多久答复，以及转接后由谁跟进。",
            "Confirm with the Spanish-language queue lead how soon they can promise a reply and who follows up after a transfer."
          ]
        },
        {
          "role": "p",
          "text": [
            "在授权范围内，对照工单状态记录和消息发送记录，分清「已结单」和「已答复」。",
            "Using records you’re authorized to review, compare ticket status history with sent-message logs to distinguish a closed ticket from one that got a reply."
          ]
        },
        {
          "role": "alex",
          "text": [
            "发一条测试咨询，看看用户现在收到的是针对问题的答复，还是只有结单通知。",
            "Send a test inquiry and see whether the user gets an answer to their question or just a closure notice."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "研究团队想找个工具共享访谈摘录，但预算只够做一次试用评估。你先验证什么？",
        "The research team wants a tool for sharing interview excerpts but has the budget for just one evaluation. What do you verify first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "用一场虚构访谈测试导出，确认摘录、标签和来源引用能一起带走。",
            "Test an export with a fictional interview and check that the excerpts, tags, and source references stay together."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照已批准的同意说明和独立生成的访问记录，弄清两者各自能说明什么。",
            "Compare the approved consent language with independently generated access records to see what each can establish."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问平时用研究结果的人，有没有哪项协作任务值得为用新工具多花维护时间。",
            "Ask the people who use the research findings whether any task they do together is worth the extra time it would take to maintain the tool."
          ]
        },
        {
          "role": "mark",
          "text": [
            "看试用报告里怎样才算「找到相关摘录」，再用一个实际查询检验这套标准。",
            "Check what the trial report counts as finding a relevant excerpt, then test that definition with a real query."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "两位研究员旁听了同一场访谈。一位认为参与者懂得怎么用搜索筛选器，另一位认为参与者只是照提示操作。你先做什么？",
        "Two researchers observed the same interview. One says the participant understood how to use the search filters. The other says they just clicked where prompted. What do you do first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "在授权范围内保留任务和操作的时间记录，对照参与者当场做了什么、访谈后又是怎么解释的。",
            "Keep the task and action timestamps you’re authorized to retain, and compare what the participant did during the interview with their explanation afterward."
          ]
        },
        {
          "role": "lena",
          "text": [
            "先问这个分歧会影响哪项设计决策，再决定值不值得多做一场访谈。",
            "Ask which design decision the disagreement would affect before deciding whether to run another interview."
          ]
        },
        {
          "role": "alex",
          "text": [
            "给下一位参与者一道不带提示的任务，看看能不能自己筛出目标结果。",
            "Give the next participant a task with no hints and see whether they can use the filters to reach the target result on their own."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和报告接收方确认：这次能报告实际观察到的情况，但还不能对参与者的理解程度下结论。",
            "Agree with the report recipient that you can share what you observed this time but can’t yet say how well the participant understood the filters."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "分析师可以用模板自助生成报表，可每周的答疑会还是坐满了人。下次答疑前，你先查什么？",
        "Analysts can generate their own reports from a template, but the weekly help session is still full. What do you check before the next session?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "看一位新分析师生成一份报表，记下做到哪一步需要别人帮忙。",
            "Watch a new analyst generate a report and note where they need outside help."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对「自助完成」是怎么定义的：有人在旁协助生成的报表，也算自助完成吗？",
            "Check the definition of self-service completion: does a report count if someone helped the analyst generate it?"
          ]
        },
        {
          "role": "lena",
          "text": [
            "按照分析师想完成的任务给问题分类，看看哪些可以靠改模板解决，哪些更适合留给人工答疑。",
            "Group questions by what analysts are trying to do, then decide which call for changes to the template and which are better handled in a live help session."
          ]
        },
        {
          "role": "leo",
          "text": [
            "理清模板、取数流程和说明文档之间的依赖关系，找出可以单独改动的环节。",
            "Map the dependencies between the template, data retrieval, and the instructions to see what can be changed on its own."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "客服指南和数据词典都用了「停用」，但指的不是一回事。你会先补哪项材料？",
        "The support guide and the data dictionary both use “deactivated,” but they mean different things. What do you document first?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "分别列出两种「停用」情形下客服可以怎么跟用户解释，再请业务负责人确认。",
            "List what Support can tell users for each meaning of “deactivated,” then ask the business owner to confirm."
          ]
        },
        {
          "role": "p",
          "text": [
            "记下两份资料各自的版本，再找一份独立的流程记录，核对两种说法是不是指同一步。",
            "Record the version of each document, then check a separate workflow record to see whether the two uses refer to the same step."
          ]
        },
        {
          "role": "leo",
          "text": [
            "画出状态从源系统传到客服界面的路径，标出应该在哪一层转换叫法。",
            "Trace how the status moves from the source system to the support interface, and show where its label should change."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查清原定义适用的版本和读者，再列出改名后需要复核的报表统计规则。",
            "Identify the version and audience the original definition was meant for, then list which reporting rules to review after the rename."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "日历集成要支持跨时区的周期性会议室预订。只来得及测一项，你会选什么？",
        "A calendar integration needs to support recurring room bookings across time zones. There’s time for only one test. What do you choose?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "确认关掉同步后，前台仍能在会议室系统里维护主日程。",
            "Check that the front desk can still maintain the master schedule in the room booking system with sync off."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用分属两个时区的普通测试账号做一次周期性预订，核对参与者日历和门牌屏上首场及后续场次的时间。",
            "Use standard test accounts in two time zones to make a recurring booking. Check the first and later meeting times in attendees’ calendars and on the room display."
          ]
        },
        {
          "role": "derek",
          "text": [
            "向日历供应商核实周期性邀请遇到夏令时切换时会怎样，再决定能承诺支持哪些预订类型。",
            "Ask the calendar vendor how recurring invitations behave when daylight saving time starts or ends before committing to which booking types you’ll support."
          ]
        },
        {
          "role": "p",
          "text": [
            "用一笔模拟预订，对照日历系统和会议室预订系统各自生成的记录，找出时间偏差最先出现在哪一端。",
            "Use a synthetic booking to compare records generated separately by the calendar and room booking systems, and see where a time discrepancy first appears."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "新同事要在三个门户之间切换才能完成入职流程。现在只够维护一份入职资源，你先做什么？",
        "New hires have to switch between three portals to finish onboarding, and there’s only enough capacity to maintain one onboarding resource. What do you do first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "问最近入职的同事，哪份资源真的帮他们办成了事，哪些只是在重复指路。",
            "Ask recent hires which resource actually helped them finish a task and which ones just repeated directions."
          ]
        },
        {
          "role": "derek",
          "text": [
            "列出已经承诺入职首日能办完的事项，请各门户负责人确认各自能负责到哪一步。",
            "List the tasks promised for day one and ask each portal owner to confirm what they can deliver."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对三份资源的点击率是怎么算的，看看系统强制跳转有没有被算成用户主动访问。",
            "Review how click-through rates are measured across the three resources, and check whether mandatory redirects count as deliberate visits."
          ]
        },
        {
          "role": "leo",
          "text": [
            "梳理开户、培训和领设备各要经过哪些系统，看看哪些入口能合到一起、哪些步骤不能中断。",
            "Map the systems needed for account setup, training, and equipment pickup. See where you can combine the navigation without breaking any of the steps."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "报表平台上有两块都叫「活跃团队」的看板：一块只统计登录，另一块也统计协作，但维护成本更高。只能留一块，你先查什么？",
        "A reporting platform has two dashboards called “Active Teams.” One counts only sign-ins. The other also counts collaboration but costs more to maintain. You can keep only one. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "以测试团队近期的一次协作为例，对照两块看板，看看使用者各能看出什么。",
            "Open both dashboards and use a recent collaboration event from a test team to see what a viewer can tell from each."
          ]
        },
        {
          "role": "p",
          "text": [
            "在授权范围内，把测试团队单独留存的协作事件与两块看板的上游记录对上，判断各自用了哪些来源。",
            "With approved access, match the test team’s separately retained collaboration events against the source records behind both dashboards to see what each relies on."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问大家用看板是为了判断哪些团队需要支持，还是只想核对谁登录过，再按实际用途取舍。",
            "Ask whether people use the dashboard to decide which teams need support or just to check who signed in. Base the choice on what they need it for."
          ]
        },
        {
          "role": "mark",
          "text": [
            "并排列出两块看板对「活跃」的定义、统计时段和计数单位，先标出哪些数字不能直接比较。",
            "Put the dashboards’ definitions of “active,” reporting windows, and counting units side by side. Flag any numbers that can’t be compared directly."
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "外勤巡检员可以离线填表，但照片有时要回办公室才能上传。改流程之前，你先做什么？",
        "Field inspectors can fill out forms offline, but sometimes their photos won’t upload until they’re back at the office. What do you do first before changing the workflow?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在网速慢的情况下做完一次巡检，看看巡检员能不能分清哪些照片传完了、哪些还在等。",
            "Complete an inspection on a slow connection and see whether staff can tell which photos have uploaded and which are still waiting."
          ]
        },
        {
          "role": "leo",
          "text": [
            "理清本地草稿、照片上传队列和服务器记录之间的关系，找出不用改表单也能调整上传流程的地方。",
            "Map how local drafts, the photo queue, and server records fit together, and find where you can change uploads without changing the form."
          ]
        },
        {
          "role": "lena",
          "text": [
            "和巡检员确认哪些照片必须现场交付，哪些晚点上传也不会耽误后续工作。",
            "Ask inspectors which photos must be delivered on site and which can be uploaded later without holding up the work."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和接收部门约定照片没到算不算「巡检已交付」，以及照片延迟时最迟多久要通知。",
            "Agree with the receiving team on whether an inspection counts as delivered without its photos and how soon they need to be told about a delay."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "快速入门文档里的示例，有人能跑通，有人卡在读取配置这一步。你从哪儿查起？",
        "Some readers can run the quickstart example, while others get stuck when it tries to load the configuration. Where do you start?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "查清示例是在哪个版本、什么环境下通过测试的，再确认测试是否预先设好了默认路径。",
            "Find out which version of the example passed and in what environment, then check whether the test had already set a default path."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先和维护者确认文档可以承诺支持哪些环境，再统一给读者的回复。",
            "Confirm which environments the maintainers can commit to supporting, then agree on what to tell readers."
          ]
        },
        {
          "role": "p",
          "text": [
            "保留脱敏后的报错和文档版本，再查单独生成的安装记录，分清是没生成配置，还是生成了却读错位置。",
            "Keep the redacted error and the documentation version. Use a separately generated install log to tell whether the config was never created or the example looked for it in the wrong place."
          ]
        },
        {
          "role": "alex",
          "text": [
            "在干净的环境里照文档一步步做，找出新读者现在最先卡在哪一步。",
            "Follow the guide in a clean environment and find the first step where a new reader gets stuck."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "采购团队想用工单自动生成订单草稿，但同一家供应商在两套系统里的编码不一样。你先弄清什么？",
        "Procurement wants tickets to generate draft orders automatically, but the two systems use different codes for the same vendors. What do you clarify first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "确认供应商编码以哪个系统为准，再梳理查不到对应编码时该怎么保留人工下单的流程。",
            "Identify which system maintains the official vendor codes, then map out how people can still place orders manually when there’s no match."
          ]
        },
        {
          "role": "p",
          "text": [
            "对照获准查看的供应商登记和订单历史，看看两份记录能否独立帮助判断是供应商改名，还是重复建档。",
            "Compare the vendor registry and order history you’re authorized to review. See whether they offer independent evidence of a vendor rename or a duplicate record."
          ]
        },
        {
          "role": "lena",
          "text": [
            "先问采购团队哪类工单最费录入时间，再决定哪些值得自动生成订单草稿。",
            "Ask Procurement which tickets take the most time to enter by hand, then decide which types are worth automating for draft orders."
          ]
        },
        {
          "role": "mark",
          "text": [
            "先核对映射样本里有没有旧编码和有多个分支的供应商，再判断原来的匹配率能不能用到这批工单上。",
            "Check whether the mapping sample includes retired codes and vendors with multiple branches before applying the existing match rate to this batch of tickets."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "培训录像已经可以打开字幕了，但学员还是说有些关键术语听不清。你先做什么？",
        "Captions are available on the training recordings, but learners say they still can’t make out some key terms. What do you do first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "请获准复核的人找到学员反馈的时间点，先单独听音轨，再对照实际字幕，分别记下哪里音频听不清、哪里字幕有误。",
            "Have an authorized reviewer listen to the audio at the reported timestamps without looking at the captions first. Then compare the two and log unclear audio separately from caption errors."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问学员做完练习必须懂哪些术语，优先校对这些片段的字幕。",
            "Ask learners which terms they need to complete the exercise, and review the captions for those clips first."
          ]
        },
        {
          "role": "alex",
          "text": [
            "关掉声音，只靠现有字幕做一道练习，看看哪条操作指令说得不清楚。",
            "Mute the audio and try an exercise using only the existing captions. See which instruction is unclear."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和培训团队确认哪些录像能继续作为必修材料，哪些要先补上文字说明再用。",
            "Agree with the training team on which recordings can stay required and which need written instructions before they’re used again."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部知识库的搜索点击率提高了，同事却更常在群里问「最新版在哪」。你先做什么？",
        "The internal knowledge base’s search click-through rate is up, but coworkers are asking “Where’s the latest version?” in chat more often. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用同事常用的问法搜几次，看看他们能不能从前几条结果里认出最新版。",
            "Try a few common searches and see whether coworkers can identify the latest version among the top results."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查清点击率是用什么作分母的，以及同一次搜索点开几份旧文档时会怎么计数。",
            "Check what goes into the click-through rate’s denominator and how it counts several old documents opened from the same search."
          ]
        },
        {
          "role": "lena",
          "text": [
            "对照群里常问的事项，判断最该花时间的是调整搜索排序、维护文档，还是明确谁负责。",
            "Look at the tasks people often ask about in chat, then decide where the effort would help most: improving search rankings, maintaining documents, or clarifying who owns them."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认每类文档以哪里为准、用哪个字段标版本，再找出不用换搜索引擎也能标出最新版的办法。",
            "Identify the authoritative source and the version field for each kind of document, then find a way to label the latest version without replacing the search engine."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "双语客服团队要把傍晚的工单队列交给另一个时区的同事。接班人只请你补一项资料，你会给什么？",
        "The bilingual support team is handing its evening queue to a team in another time zone. The incoming shift asks for one more resource. What do you give them?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "一张交班表，写清哪些答复已经承诺但还没给、最迟何时回复，以及每项由谁接手。",
            "A handoff list of promised replies still outstanding, when they’re due, and who takes over each one."
          ]
        },
        {
          "role": "p",
          "text": [
            "一份索引，注明哪里可以按权限查看原始对话、交班时各自是什么状态，以及记录保留多久。",
            "An index showing where authorized staff can find the original conversations, their status at handoff, and how long the records are kept."
          ]
        },
        {
          "role": "leo",
          "text": [
            "一份接管流程，说明队列交给下一班后哪些通知会变，以及怎么切回去。",
            "A procedure explaining which notifications change when the queue changes hands and how to switch back."
          ]
        },
        {
          "role": "mark",
          "text": [
            "一张简明说明，写清两班各自怎么算等待时间、哪些历史数字不能直接比较。",
            "A quick reference explaining how each shift measures wait time and which historical figures can’t be compared directly."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "志愿活动的报名表要接入排班工具。以前，候补名单都是手工维护的。你会先测哪一步？",
        "The volunteer signup form will feed into the scheduling tool. Until now, the waitlist was managed by hand. What do you test first?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "暂停导入，确认组织者仍能维护候补顺序，而且恢复导入时也能接得上。",
            "Pause the import and check that organizers can still manage the waitlist order and pick up where they left off when importing resumes."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用测试名额走一遍取消和递补流程，看看候补者实际会收到什么通知。",
            "Use test entries to cancel a signup and fill the spot from the waitlist. See what notice that participant actually receives."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先和活动负责人确认候补的时限和确认规则，再决定报名页可以向参与者承诺什么。",
            "Confirm the waitlist deadlines and confirmation rules with the event lead before deciding what the signup page can promise participants."
          ]
        },
        {
          "role": "p",
          "text": [
            "用一组测试数据，对照报名表的原始提交记录和排班工具自己的变更记录，看看事后能不能还原递补依据。",
            "For a test case, compare the original signup submissions with the scheduling tool’s own change history to see whether you can later tell why that person got the spot."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "三个团队各自维护同一份数据词典的副本。每改一个字段，就得更新三遍。你先提什么调整？",
        "Three teams each maintain a copy of the same data dictionary. Every field change has to be made three times. What change do you propose first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "逐组确认各自的副本有什么实际用途，再决定哪些内容能合并、哪些需要单独保留。",
            "Find out what each team actually needs its copy for, then decide what can be combined and what needs to stay separate."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和三个团队约定由谁确认字段变更，以及下游团队最迟什么时候能看到更新。",
            "Agree with all three teams on who signs off on field changes and how soon downstream teams must be able to see the update."
          ]
        },
        {
          "role": "mark",
          "text": [
            "抽查曾有分歧的字段，分清是某份副本没及时更新，还是业务定义原本就不同。",
            "Spot-check fields that have differed before to see whether a copy was out of date or the teams were using different business definitions."
          ]
        },
        {
          "role": "leo",
          "text": [
            "先拿一个字段试试，用同一个来源生成三种视图，确认旧链接还能用，必要时也能切回去。",
            "Take one field and generate all three views from a single source. Check that old links still work and that you can switch back if needed."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "预订页显示测试环境空闲，值班群却说一直有人在用。团队在考虑要不要扩容。你先查什么？",
        "The booking page shows a test environment as free, but the on-call team says it’s been occupied for hours. The team is considering adding capacity. What do you check first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "用普通测试账号试着预订一次，看看页面显示空闲时，实际能不能拿到可用的环境。",
            "Try booking with a standard test account and see whether you can actually use the environment when it’s listed as free."
          ]
        },
        {
          "role": "p",
          "text": [
            "把获准查看的预订历史与环境端独立记录的使用时间对照，分清是没人预订，还是确实没人用。",
            "Compare the booking history you’re authorized to see with usage times logged independently by the environment. Check whether it was just unbooked or actually unused."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问清谁确实需要整段时间独占环境，再比较扩容和调整共享规则分别会让谁承担成本。",
            "Find out who really needs exclusive access for a whole time slot, then compare who would bear the costs of adding capacity or changing the sharing rules."
          ]
        },
        {
          "role": "mark",
          "text": [
            "先统一「空闲」的定义和统计时段：是指没有预订，还是没有任务在跑？",
            "Agree on the time window and what counts as free: no booking, or no running jobs?"
          ]
        }
      ],
      "kind": "it"
    }
  ],
  [
    {
      "text": [
        "几个内部页面共用一套组件。有同事反映，调大字号后，有些表格的操作按钮看不全。你先做什么？",
        "Several internal pages share a component library. Some coworkers say table action buttons get cut off when they increase the text size. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "调大系统字号，从列表进入编辑流程，记下哪些操作按钮看得见却点不到。",
            "Increase the system text size and try editing an item from the list. Note which action buttons are visible but can’t be used."
          ]
        },
        {
          "role": "leo",
          "text": [
            "弄清是共用的表格组件还是页面布局限制了宽度，再找一个不牵动其他页面的修复点。",
            "Check whether the shared table component or the page layout is limiting the width, then find a fix that doesn’t require changes to other pages."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问需要用大字号的同事最常在表格里做哪些操作，优先给这些操作留够空间。",
            "Ask coworkers who rely on large text which table actions they use most, then make room for those actions first."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和各页面负责人确认验收时哪些字号、视口宽度和任务的组合必须通过。",
            "Agree with the page owners on which combinations of text size, viewport width, and tasks have to pass testing."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "借来的设备交回服务台后显示「已归还」，下一位却还是不能预约。你先查什么？",
        "A device is marked “returned” after it’s brought back to the service desk, but the next person still can’t reserve it. What do you check first?"
      ],
      "options": [
        {
          "role": "mark",
          "text": [
            "看旧流程怎么定义「已归还」，再确认换系统后，这个状态是否仍表示设备已经检查完、可以再次借用。",
            "Check what “returned” meant in the old workflow and whether it still means the device has been inspected and is available to borrow in the new system."
          ]
        },
        {
          "role": "derek",
          "text": [
            "先和服务台确认哪些取件时段现在就能答复用户，哪些得等设备检查完再确认。",
            "Ask the service desk which pickup times they can offer now and which they can’t confirm until the inspection is complete."
          ]
        },
        {
          "role": "p",
          "text": [
            "在授权范围内，对照实物交接单和预约状态记录，分清设备已收回和设备已重新开放预约。",
            "With authorized access, compare the service desk’s intake record with the reservation status history. Check whether the device was merely received or made available to reserve again."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用一件测试设备走一遍归还和重新预约，找出普通借用者卡在哪一步。",
            "Return a test device and try to reserve it again to find the step where a regular borrower gets blocked."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "好几个团队在用内部测试数据生成器，但维护者要转岗了。决定交给谁之前，你先看什么？",
        "Several teams use an internal test-data generator, but its maintainer is moving to another role. What do you check before deciding who should take over?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "盘点生成器依赖的模板和接口，确认测试样本能不能导出来交给团队独立运行。",
            "List the templates and interfaces the generator depends on, then see whether the test fixtures can be exported and handed to a team to run on its own."
          ]
        },
        {
          "role": "p",
          "text": [
            "挑一批实际生成的测试样本，把执行记录和接收方独立记录的批次号、模板版本对照，确认交接后还能追溯。",
            "Pick a batch of generated test fixtures and check the run log against the batch ID and template version that the receiving team recorded independently. See whether the batch can still be traced after handoff."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问实际使用的同事，哪些测试样本每周都要靠它生成，哪些自定义功能可以少花些时间维护。",
            "Ask the people who use it which fixtures they rely on it to generate each week and which custom features could get less maintenance."
          ]
        },
        {
          "role": "mark",
          "text": [
            "回看生成器原来的覆盖证明，确认里面哪些断言对现在的样本版本还成立。",
            "Review the generator’s original coverage evidence to see which assertions still apply to the current fixture versions."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "导师说新同事能独立做代码评审，新同事却说还是离不开会前预演。你先怎么弄清情况？",
        "Mentors say new hires can review code independently, but the new hires say they still rely on a rehearsal before the review. What do you do first?"
      ],
      "options": [
        {
          "role": "p",
          "text": [
            "征得参与者同意后，对照正式评审记录和单独记下的预演安排，分清哪些是独立判断，哪些来自事先的提示。",
            "With participants’ consent, compare the formal review records with separately kept rehearsal notes to distinguish independent judgment from hints given in advance."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问问双方，预演中的哪些环节提高了评审质量，哪些成本太高、只适合第一次用。",
            "Ask both groups which parts of the rehearsal improve review quality and which cost too much to repeat after the first session."
          ]
        },
        {
          "role": "alex",
          "text": [
            "观察下一次低风险的评审练习，记下新同事能独立完成哪些步骤、什么时候需要导师提示。",
            "Watch the next low-risk practice review. Note what the new hire can do alone and when they need a prompt from a mentor."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和带教负责人约定哪些评审可以由新同事单独接手，哪些暂时还需要搭档。",
            "Agree with the training lead on which reviews new hires can handle on their own and which still need a partner."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "设计组给工程师出了标注模板，但交接时的问题并没有变少。你先从哪类线索查起？",
        "Design introduced an annotation template for engineers, but the number of handoff questions hasn’t dropped. What clue do you look for first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "跟着一位工程师从打开设计稿走到开始实现，看看最近一次在哪条标注上卡住了。",
            "Follow an engineer from opening a design to starting implementation and note the first annotation that holds them up."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对模板上线前后对「交接问题」的分类是不是一致，尤其要分清是在问需求，还是在找标注。",
            "Check whether handoff questions were categorized the same way before and after launch, especially questions about requirements versus questions about where to find an annotation."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问不同团队最常需要确认哪些设计信息，再决定还要不要把每一项标注都设为必填。",
            "Ask different teams which design details they most often need to confirm, then decide whether every annotation field should stay mandatory."
          ]
        },
        {
          "role": "leo",
          "text": [
            "找出哪些信息已经在组件库里，看看能不能以组件库为唯一来源，不用在每份设计稿里再手填一遍。",
            "Find out which details are already in the component library and whether the library can be the single source instead of having designers re-enter them in each design."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "合作方要接入活动取消通知，你现在只能先补一节文档。你会补什么？",
        "A partner needs to integrate event cancellation notifications. You can add just one section to the docs for now. What do you add?"
      ],
      "options": [
        {
          "role": "derek",
          "text": [
            "写清通知交付的约定、示例验证了哪些情况，以及接收端需要满足哪些前提。",
            "Explain what you’re committing to deliver, which cases the examples cover in testing, and what the receiving system needs in place."
          ]
        },
        {
          "role": "p",
          "text": [
            "用示例说明如何在授权范围内把收发两端独立生成的记录对应起来，并写明各自保留多久。",
            "Show how authorized teams can match records generated independently by the sender and receiver, and state how long each side keeps them."
          ]
        },
        {
          "role": "leo",
          "text": [
            "画出事件来源、通知接收方和备用查询之间的依赖关系，说明停用接收器后怎么继续核对取消状态。",
            "Map how the event source, notification receiver, and fallback lookup depend on one another. Explain how to check the cancellation status with the receiver turned off."
          ]
        },
        {
          "role": "mark",
          "text": [
            "补上示例实际验证过的接口版本，并说明哪些旧版本的行为不能直接套用到当前版本。",
            "List the interface versions the examples actually verify, and explain which behaviors from older versions you can’t assume still apply."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "自助打印终端要加扫码取件，但有些人没有能扫码的手机。现场试用只能检查一项，你选什么？",
        "A self-service print station is adding QR code pickup, but some people don’t have a phone that can scan the code. You can run just one check during the trial. What do you choose?"
      ],
      "options": [
        {
          "role": "leo",
          "text": [
            "演练怎么关闭扫码取件，同时保留原有的取件方式和待取件队列。",
            "Practice turning off QR code pickup while keeping the old pickup method and the queue of jobs waiting to be collected intact."
          ]
        },
        {
          "role": "alex",
          "text": [
            "用普通账号、不用手机走一遍取件流程，看看能不能在终端旁完成取件。",
            "Use a regular account and no phone to see whether you can collect a print job at the station."
          ]
        },
        {
          "role": "derek",
          "text": [
            "和服务台确认协助取件需要哪些条件，再决定试用告示上能写哪些服务时段。",
            "Check with the service desk on what they need for assisted pickup before deciding which hours to list on the trial notice."
          ]
        },
        {
          "role": "p",
          "text": [
            "用一笔测试任务对照队列状态和打印机的完成记录，确认事后能不能分清是「领不到」还是「没打印」。",
            "For a test job, compare its queue status with the printer’s completion record to see whether you can later tell a pickup problem from a job that never printed."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部工具有每周答疑、文档和工具内提示，现在只能保证其中两项。你先查什么？",
        "An internal tool offers weekly office hours, documentation, and in-app guidance, but there’s only enough capacity to keep two. What do you check first?"
      ],
      "options": [
        {
          "role": "lena",
          "text": [
            "看每种渠道实际解决了哪些问题，以及停掉其中任何一项会让哪些同事多花时间。",
            "Find out which problems each channel actually solves and whose work would take longer if one were dropped."
          ]
        },
        {
          "role": "derek",
          "text": [
            "梳理已经向使用团队承诺的答疑时段和文档更新期限，找出哪些承诺需要重新商量。",
            "List the office hours and documentation update deadlines already promised to teams, and identify which commitments need to be renegotiated."
          ]
        },
        {
          "role": "mark",
          "text": [
            "查各渠道的效果数据能不能直接比较，特别是有没有把多次追问和一次就解决的问题分开统计。",
            "Check whether the numbers are comparable across channels, especially whether they separate repeat requests from issues resolved on the first try."
          ]
        },
        {
          "role": "leo",
          "text": [
            "确认停掉某个渠道后，同事还能不能从现有入口找到有人维护的帮助资源。",
            "Check whether the existing entry points would still lead coworkers to help that’s actively maintained if one channel were dropped."
          ]
        }
      ],
      "kind": "it"
    },
    {
      "text": [
        "内部编辑器调高默认对比度后，有人终于能看清代码了，也有人说错误标注和选中状态更难区分了。你先做什么？",
        "The internal editor now uses higher contrast by default. Some coworkers can finally read the code, while others find it harder to tell error markers from selections. What do you do first?"
      ],
      "options": [
        {
          "role": "alex",
          "text": [
            "在测试项目里用当前主题正常编辑，等错误标注和选中状态同时出现时，看看两者能不能分清。",
            "Use the current theme in a test project. Edit as usual until both states appear, then see whether you can tell them apart."
          ]
        },
        {
          "role": "p",
          "text": [
            "在获准的测试中，对照主题变更记录和独立采集的实际渲染结果，查清从哪个版本开始容易混淆。",
            "In an approved test, compare the theme change history with independently captured renders to find which version introduced the confusion."
          ]
        },
        {
          "role": "lena",
          "text": [
            "问哪些同事需要新的对比度、哪些更容易看错标注。先保住代码可读性的改善，再优先处理容易引起误操作的状态。",
            "Ask who relies on the new contrast and who misreads the markers. Keep the readability gains and first address states that can cause users to take the wrong action."
          ]
        },
        {
          "role": "mark",
          "text": [
            "核对以前的验收是不是只测了静态文字对比度，漏掉了错误标注和选中状态重叠的情况。",
            "Check whether earlier acceptance tests only measured static text contrast and missed cases where error markers and selections overlap."
          ]
        }
      ],
      "kind": "it"
    }
  ]
];
