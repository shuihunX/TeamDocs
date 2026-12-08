# 人员管理-获取标段下的人员信息（提供给穿透式）

**接口地址**：`/znjz/ibp-service/api/PerMage/getWorkerInfoBySegmentId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-获取标段下的人员信息（提供给穿透式）

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| segmentId | 标段Id | body | true | string | string |
| id | 人员Id，传值查询大于此Id人员数据 | body | false | string | string |
| dateTime | 格式 yyyy-MM-dd，传值查询大于此时间人员数据 | body | false | string(date-time) | string(date-time) |
| isAjb | 是否是安监办成员 0否 1是；枚举：0、1 | body | false | integer(int32) | integer(int32) |
| ryType | 人员类型 1管理人员 2 作业人员 默认查管理人员；枚举：1、2 | body | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWorkerDetailInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WorkerDetailInfoVO |
| └─ id | 人员Id | integer(int64) | integer(int64) |
| └─ workerName | 工人姓名 | string | string |
| └─ mobile | 手机号（加密） | string | string |
| └─ idCardNumber | 身份证号码（加密） | string | string |
| └─ sex | 性别 0男 1女 | integer(int64) | integer(int64) |
| └─ projectId | 项目Id | integer(int64) | integer(int64) |
| └─ segmentId | 标段Id | integer(int64) | integer(int64) |
| └─ gqId | 工区ID | integer(int64) | integer(int64) |
| └─ companyId | 劳务公司Id | integer(int64) | integer(int64) |
| └─ teamId | 班组Id | integer(int64) | integer(int64) |
| └─ postType | 作业人员岗位 | string | string |
| └─ status | 状态 1在场 2 退场 3休假 | integer(int64) | integer(int64) |
| └─ urgentLinkMan | 紧急联系人 | string | string |
| └─ urgentLinkManRelation | 紧急联系人关系 | string | string |
| └─ urgentLinkManPhone | 紧急联系人手机号码 | string | string |
| └─ address | 居住地址 | string | string |
| └─ ryType | 人员类型 1 管理人员 2 民工 | integer(int64) | integer(int64) |
| └─ departId | 部门Id 仅管理人员 | integer(int64) | integer(int64) |
| └─ departName | 部门名称 仅管理人员 | string | string |
| └─ jobName | 职务 职称 | string | string |
| └─ safeType | 管理人员岗位类型（ryType=1时有值）(1.安全总监 2.网格安全员(穿透式)3.领工员4.项目经理 5.总工6.商务经理) | integer(int64) | integer(int64) |
| └─ workAbility | 工作能力 | string | string |
| └─ education | 学历 | integer(int64) | integer(int64) |
| └─ health | 健康状况 | integer(int64) | integer(int64) |
| └─ politicalAffiliation | 政治面貌 | string | string |
| └─ emailAddress | 电子邮箱 | string | string |
| └─ major | 专业 | string | string |
| └─ marriageStatus | 婚姻状况 | string | string |
| └─ companyName | 劳务公司名称 | string | string |
| └─ teamName | 班组名称 | string | string |
| └─ rank | 职级 | string | string |
| └─ approveStatus | 审批状态 | integer(int64) | integer(int64) |
| └─ approvePost | 审批岗位 | string | string |
| └─ version | 版本 | string | string |
| └─ approveWheel | 审批轮次 | integer(int64) | integer(int64) |
| └─ majorYear | 专业年限 | string | string |
| └─ jlApproveUserId | 监理审批用户Id | string | string |
| └─ jlApproveUserName | 监理审批用户姓名 | string | string |
| └─ jlApproveOpinion | 监理审批意见 | string | string |
| └─ firstApproveStatus | 首次审批状态 | integer(int64) | integer(int64) |
| └─ workType | 工种类型 多个用逗号拼接 | string | string |
| └─ workTypeName | 工种名称 | string | string |
| └─ sdate | 进场时间（包含时分秒） | string | string |
| └─ edate | 退场时间（包含时分秒） | string | string |
| └─ nation | 民族 | string | string |
| └─ nationCode | 民族code | string | string |
| └─ birthday | 出生日期 | string | string |
| └─ grantOrg | 发证机关 | string | string |
| └─ nativePlace | 籍贯 | string | string |
| └─ startDate | 身份证有效起始日期 | string | string |
| └─ endDate | 身份证有效截止日期 | string | string |
| └─ formalWorker | 是否是正式员工 0=否 1=是 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 人员Id
      "workerName": "", // 工人姓名
      "mobile": "", // 手机号（加密）
      "idCardNumber": "", // 身份证号码（加密）
      "sex": 0, // 性别 0男 1女
      "projectId": 0, // 项目Id
      "segmentId": 0, // 标段Id
      "gqId": 0, // 工区ID
      "companyId": 0, // 劳务公司Id
      "teamId": 0, // 班组Id
      "postType": "", // 作业人员岗位
      "status": 0, // 状态 1在场 2 退场 3休假
      "urgentLinkMan": "", // 紧急联系人
      "urgentLinkManRelation": "", // 紧急联系人关系
      "urgentLinkManPhone": "", // 紧急联系人手机号码
      "address": "", // 居住地址
      "ryType": 0, // 人员类型 1 管理人员 2 民工
      "departId": 0, // 部门Id 仅管理人员
      "departName": "", // 部门名称 仅管理人员
      "jobName": "", // 职务 职称
      "safeType": 0, // 管理人员岗位类型（ryType=1时有值）(1.安全总监 2.网格安全员(穿透式)3.领工员4.项目经理 5.总工6.商务经理)
      "workAbility": "", // 工作能力
      "education": 0, // 学历
      "health": 0, // 健康状况
      "politicalAffiliation": "", // 政治面貌
      "emailAddress": "", // 电子邮箱
      "major": "", // 专业
      "marriageStatus": "", // 婚姻状况
      "companyName": "", // 劳务公司名称
      "teamName": "", // 班组名称
      "rank": "", // 职级
      "approveStatus": 0, // 审批状态
      "approvePost": "", // 审批岗位
      "version": "", // 版本
      "approveWheel": 0, // 审批轮次
      "majorYear": "", // 专业年限
      "jlApproveUserId": "", // 监理审批用户Id
      "jlApproveUserName": "", // 监理审批用户姓名
      "jlApproveOpinion": "", // 监理审批意见
      "firstApproveStatus": 0, // 首次审批状态
      "workType": "", // 工种类型 多个用逗号拼接
      "workTypeName": "", // 工种名称
      "sdate": "", // 进场时间（包含时分秒）
      "edate": "", // 退场时间（包含时分秒）
      "nation": "", // 民族
      "nationCode": "", // 民族code
      "birthday": "", // 出生日期
      "grantOrg": "", // 发证机关
      "nativePlace": "", // 籍贯
      "startDate": "", // 身份证有效起始日期
      "endDate": "", // 身份证有效截止日期
      "formalWorker": 0 // 是否是正式员工 0=否 1=是
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理接口>)
