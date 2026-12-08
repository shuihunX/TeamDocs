# 查询全部报警规则配置

**接口地址**：`/znjz/ibp-service/api/alarm/rule-config/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：供新增报警联系人时下拉选择规则配置

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListAlarmRuleConfig |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | AlarmRuleConfig |
| └─ createTime |  | string(date-time) | string(date-time) |
| └─ updateTime |  | string(date-time) | string(date-time) |
| └─ createBy |  | integer(int64) | integer(int64) |
| └─ updateBy |  | integer(int64) | integer(int64) |
| └─ isDeleted |  | integer(int32) | integer(int32) |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ systemSource | 系统来源 | string | string |
| └─ alarmLevel | 报警等级 | integer(int32) | integer(int32) |
| └─ remark | 备注 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "createTime": "",
      "updateTime": "",
      "createBy": 0,
      "updateBy": 0,
      "isDeleted": 0,
      "id": 0, // 主键ID
      "systemSource": "", // 系统来源
      "alarmLevel": 0, // 报警等级
      "remark": "" // 备注
    }
  ]
}
```

[返回目录](<../目录.md#tag-报警规则配置管理>)
