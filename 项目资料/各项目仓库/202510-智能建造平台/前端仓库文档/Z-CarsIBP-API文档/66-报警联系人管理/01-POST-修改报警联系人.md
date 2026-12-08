# 修改报警联系人

**接口地址**：`/znjz/ibp-service/api/alarm/contact/updateAlarmContactPerson`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：仅可修改规则和备注，personId/personName/sourceType/personPhone不可修改

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 主键ID（修改时传入） | body | false | integer(int64) | integer(int64) |
| personId | 联系人ID | body | false | string | string |
| personName | 联系人姓名 | body | false | string | string |
| sourceType | 人员来源：worker=作业人员(PER_MAGE_WORKER), user=系统用户(DATAL_USER) | body | false | string | string |
| personPhone | 联系人手机号（作业人员必填且需与人员表匹配） | body | false | string | string |
| remark | 备注 | body | false | string | string |
| rules | 推送规则列表（多条规则独立配置内容、范围、通知形式） | body | false | array | AlarmContactRuleDTO |
| └─ id | 规则ID（修改时传入） |  | false | integer(int64) | integer(int64) |
| └─ system | 系统简称（如 gxxs） |  | false | string | string |
| └─ warningTypes | 告警类型，推荐单个值（如 GXYSYJ），兼容多个逗号分隔（如 GXYSYJ,XHYSYJ），空=该系统下全部类型 |  | false | string | string |
| └─ projectId | 项目ID，多个逗号分隔，空=全部项目 |  | false | string | string |
| └─ sectionId | 标段ID，多个逗号分隔，空=全部标段 |  | false | string | string |
| └─ buildId | 构筑物ID，多个逗号分隔，空=全部构筑物 |  | false | string | string |
| └─ siteId | 工点ID，多个逗号分隔，空=全部工点 |  | false | string | string |
| └─ notifySms | 是否推送短信：1-推送，0-不推送 |  | false | integer(int32) | integer(int32) |
| └─ notifyWechat | 是否推送微信公众号：1-推送，0-不推送 |  | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultVoid |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-报警联系人管理>)
