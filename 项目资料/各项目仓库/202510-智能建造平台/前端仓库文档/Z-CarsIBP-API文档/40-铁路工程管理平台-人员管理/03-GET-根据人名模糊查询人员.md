# 根据人名模糊查询人员

**接口地址**：`/znjz/ibp-service/api/perMage/searchWorker`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：通用接口，作业人员返回班组名称，系统用户返回用户名，最多20条

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| name |  | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWorkerSearchVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WorkerSearchVO |
| └─ id | 人员ID | integer(int64) | integer(int64) |
| └─ name | 姓名 | string | string |
| └─ phone | 手机号 | string | string |
| └─ orgName | 组织名称：劳务人员返回班组名称，单位人员返回项目组织部门名称 | string | string |
| └─ jobName | 职位 | string | string |
| └─ departName | 部门名称 | string | string |
| └─ companyName | 劳务公司名称 | string | string |
| └─ teamName | 班组名称 | string | string |
| └─ sourceType | 人员来源：worker=劳务人员, user=系统用户 | string | string |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ canNotifyWechat | 是否可推送微信公众号：true-已绑定公众号可推送，false-不可推送 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 人员ID
      "name": "", // 姓名
      "phone": "", // 手机号
      "orgName": "", // 组织名称：劳务人员返回班组名称，单位人员返回项目组织部门名称
      "jobName": "", // 职位
      "departName": "", // 部门名称
      "companyName": "", // 劳务公司名称
      "teamName": "", // 班组名称
      "sourceType": "", // 人员来源：worker=劳务人员, user=系统用户
      "projectId": 0, // 项目ID
      "canNotifyWechat": false // 是否可推送微信公众号：true-已绑定公众号可推送，false-不可推送
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理>)
