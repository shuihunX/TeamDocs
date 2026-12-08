# 获取隧道风险进度数据

**接口地址**：`/znjz/ibp-service/api/bp/tunnel/getTunnelsByRtIds`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取隧道风险进度数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| rtIds | 隧道id串，以逗号相连 | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTunnelRiskProgressVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TunnelRiskProgressVO |
| └─ id | id | integer(int64) | integer(int64) |
| └─ bjAlert | 步距预警 | integer(int32) | integer(int32) |
| └─ bjAlertStr | 步距预警 | string | string |
| └─ brokenChainFlag | 断链标识 0 无 1有 | integer(int32) | integer(int32) |
| └─ cityId | 城市id | integer(int32) | integer(int32) |
| └─ confirmFlag | 连续里程是否需确认: 0不需要，1需要 | integer(int32) | integer(int32) |
| └─ constructionMethod | 施工方法（0，钻爆法,1，掘进机（TBM）法,2，盾构法,3，明挖法） | integer(int32) | integer(int32) |
| └─ createDate | 创建日期 | string(date-time) | string(date-time) |
| └─ dchsgMilestoneWithDK | 道床施工起点里程 | string | string |
| └─ dchsgMilestoneWithFloat | 道床施工起点里程 | string | string |
| └─ dcsgEndDate | 道床施工结束日期 | string(date-time) | string(date-time) |
| └─ dcsgEndDateStr | 道床施工结束日期 | string | string |
| └─ dcsgMilestone | 道床施工结束里程 | integer(int64) | integer(int64) |
| └─ dcsgStartDate | 道床施工开始日期 | string(date-time) | string(date-time) |
| └─ dcsgStartDateStr | 道床施工开始日期 | string | string |
| └─ designSpeed | 设计时速 | integer(int32) | integer(int32) |
| └─ endMilestone | 结束里程 | integer(int64) | integer(int64) |
| └─ endMilestoneWithDK | 结束里程冠号形式 | string | string |
| └─ endMilestoneWithFloat | 结束里程 | string | string |
| └─ endPrefix | 结束冠号 | string | string |
| └─ finishLength | 完成长度 分米 | integer(int64) | integer(int64) |
| └─ finishLengthWithFloat | 完成长度 米 | string | string |
| └─ forkMilestoneWithFloat | 分叉里程 米 | string | string |
| └─ highRisk | 隧道高风险标识 | integer(int32) | integer(int32) |
| └─ highRiskStr | 隧道风险等级1(一般风险)，2(中度风险)，3(高风险)，4(极高风险) | string | string |
| └─ initFlag | 隧道初始化: 0为未初始化，1为已初始化隧道，2为已初始化工点，3为已初始化围岩 | integer(int32) | integer(int32) |
| └─ jdAlert | 进度预警正常(1, "正常"),滞后(2, "滞后"),严重滞后(3, "严重滞后") | integer(int32) | integer(int32) |
| └─ jdAlertStr | 进度预警 | string | string |
| └─ jhkgDate | 计划开工日期 | string(date-time) | string(date-time) |
| └─ jhkgDateStr | 计划开工日期 | string | string |
| └─ jhwcDate | 计划完工日期 | string(date-time) | string(date-time) |
| └─ jhwcDateStr | 计划完工日期 | string | string |
| └─ kdArea | 开挖面积(单位：平米) | string | string |
| └─ lengthType | 长度分类 | string | string |
| └─ maxBuryingDepth | 最大埋深 | integer(int32) | integer(int32) |
| └─ modifyDate | 修改日期 | string(date-time) | string(date-time) |
| └─ name | 名称 | string | string |
| └─ passDateStr | 架梁通过时间 | string | string |
| └─ passFlag | 是否过架梁车 0为不通过，1为通过 | integer(int32) | integer(int32) |
| └─ pgEndDate | 铺轨结束日期 | string(date-time) | string(date-time) |
| └─ pgEndDateStr | 铺轨结束日期 | string | string |
| └─ pgStartDate | 铺轨起始日期 | string(date-time) | string(date-time) |
| └─ pgStartDateStr | 铺轨起始日期 | string | string |
| └─ projectId | 项目id | string | string |
| └─ provinceId | 省份id | integer(int32) | integer(int32) |
| └─ redThreshold | 红色进度预警阈值 百分比 | integer(int32) | integer(int32) |
| └─ riskDescription | 风险描述 | string | string |
| └─ riskGeology | 风险地质 | string | string |
| └─ riskLevel | 风险等级 | integer(int32) | integer(int32) |
| └─ rmodifyDate | 基础平台修改日期 | string(date-time) | string(date-time) |
| └─ rtID | 基础平台id | string | string |
| └─ singleDoubleLine | 线路类型（单线单洞隧道：0，双线单洞隧道：1，分岔隧道：2，双线双洞隧道：3） | integer(int32) | integer(int32) |
| └─ startMilestone | 起始里程 | integer(int64) | integer(int64) |
| └─ startMilestoneWithDK | 起始里程冠号形式 | string | string |
| └─ startMilestoneWithFloat | 起始里程 | string | string |
| └─ startPrefix | 起始冠号 | string | string |
| └─ statusFlag | 施工状态 0 未开工 1施工中 2 完成 | integer(int32) | integer(int32) |
| └─ statusFlagStr | 施工状态 | string | string |
| └─ tlength | 隧道长度 分米 | integer(int64) | integer(int64) |
| └─ tlengthWithFloat | 隧道长度 | string | string |
| └─ tqzhDate | 提前滞后天数 | integer(int32) | integer(int32) |
| └─ transportType | 运输类型 无轨运输：0 有轨运输：1 | integer(int32) | integer(int32) |
| └─ tunnelAddr | 行政区 | string | string |
| └─ type | 隧道类型（0：暗洞；1：明洞） | integer(int32) | integer(int32) |
| └─ tywcDate | 推演完工日期 | string(date-time) | string(date-time) |
| └─ useFlag | 逻辑删除 | integer(int32) | integer(int32) |
| └─ yellowThreshold | 黄色进度预警阈值 百分比 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // id
      "bjAlert": 0, // 步距预警
      "bjAlertStr": "", // 步距预警
      "brokenChainFlag": 0, // 断链标识 0 无 1有
      "cityId": 0, // 城市id
      "confirmFlag": 0, // 连续里程是否需确认: 0不需要，1需要
      "constructionMethod": 0, // 施工方法（0，钻爆法,1，掘进机（TBM）法,2，盾构法,3，明挖法）
      "createDate": "", // 创建日期
      "dchsgMilestoneWithDK": "", // 道床施工起点里程
      "dchsgMilestoneWithFloat": "", // 道床施工起点里程
      "dcsgEndDate": "", // 道床施工结束日期
      "dcsgEndDateStr": "", // 道床施工结束日期
      "dcsgMilestone": 0, // 道床施工结束里程
      "dcsgStartDate": "", // 道床施工开始日期
      "dcsgStartDateStr": "", // 道床施工开始日期
      "designSpeed": 0, // 设计时速
      "endMilestone": 0, // 结束里程
      "endMilestoneWithDK": "", // 结束里程冠号形式
      "endMilestoneWithFloat": "", // 结束里程
      "endPrefix": "", // 结束冠号
      "finishLength": 0, // 完成长度 分米
      "finishLengthWithFloat": "", // 完成长度 米
      "forkMilestoneWithFloat": "", // 分叉里程 米
      "highRisk": 0, // 隧道高风险标识
      "highRiskStr": "", // 隧道风险等级1(一般风险)，2(中度风险)，3(高风险)，4(极高风险)
      "initFlag": 0, // 隧道初始化: 0为未初始化，1为已初始化隧道，2为已初始化工点，3为已初始化围岩
      "jdAlert": 0, // 进度预警正常(1, "正常"),滞后(2, "滞后"),严重滞后(3, "严重滞后")
      "jdAlertStr": "", // 进度预警
      "jhkgDate": "", // 计划开工日期
      "jhkgDateStr": "", // 计划开工日期
      "jhwcDate": "", // 计划完工日期
      "jhwcDateStr": "", // 计划完工日期
      "kdArea": "", // 开挖面积(单位：平米)
      "lengthType": "", // 长度分类
      "maxBuryingDepth": 0, // 最大埋深
      "modifyDate": "", // 修改日期
      "name": "", // 名称
      "passDateStr": "", // 架梁通过时间
      "passFlag": 0, // 是否过架梁车 0为不通过，1为通过
      "pgEndDate": "", // 铺轨结束日期
      "pgEndDateStr": "", // 铺轨结束日期
      "pgStartDate": "", // 铺轨起始日期
      "pgStartDateStr": "", // 铺轨起始日期
      "projectId": "", // 项目id
      "provinceId": 0, // 省份id
      "redThreshold": 0, // 红色进度预警阈值 百分比
      "riskDescription": "", // 风险描述
      "riskGeology": "", // 风险地质
      "riskLevel": 0, // 风险等级
      "rmodifyDate": "", // 基础平台修改日期
      "rtID": "", // 基础平台id
      "singleDoubleLine": 0, // 线路类型（单线单洞隧道：0，双线单洞隧道：1，分岔隧道：2，双线双洞隧道：3）
      "startMilestone": 0, // 起始里程
      "startMilestoneWithDK": "", // 起始里程冠号形式
      "startMilestoneWithFloat": "", // 起始里程
      "startPrefix": "", // 起始冠号
      "statusFlag": 0, // 施工状态 0 未开工 1施工中 2 完成
      "statusFlagStr": "", // 施工状态
      "tlength": 0, // 隧道长度 分米
      "tlengthWithFloat": "", // 隧道长度
      "tqzhDate": 0, // 提前滞后天数
      "transportType": 0, // 运输类型 无轨运输：0 有轨运输：1
      "tunnelAddr": "", // 行政区
      "type": 0, // 隧道类型（0：暗洞；1：明洞）
      "tywcDate": "", // 推演完工日期
      "useFlag": 0, // 逻辑删除
      "yellowThreshold": 0 // 黄色进度预警阈值 百分比
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道形象化>)
