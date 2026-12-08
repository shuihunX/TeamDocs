# 批量新增或修改超时未处置升级推送规则

**接口地址**：`/znjz/ibp-service/api/alarm/escalation/saveRule`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：前端一次提交全部规则；每条 id 为空表示新增、不为空表示修改；推送人员为整体替换（先删后增）；超时分钟数+系统简称+报警类型组合唯一，一个报警类型只能有一条规则；作业人员手机号取 PER_MAGE_WORKER.MOBILE，系统用户无需手机号；标段推送范围由后端解析（作业人员取 PER_MAGE_WORKER.SECTION_ID，系统用户取 DATAL_USER_PERMISSION.SECTION_IDS）；仅推送短信

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | AlarmEscalationRuleDTO |
| └─ id | 主键ID：为空表示新增，不为空表示修改 |  | false | integer(int64) | integer(int64) |
| └─ ruleName | 规则名称，如：30分钟未处置升级 |  | false | string | string |
| └─ timeoutMinutes | 超时分钟数，如 30/60/120 |  | true | integer(int32) | integer(int32) |
| └─ system | 系统简称（如 gxxs），空=全部系统 |  | false | string | string |
| └─ warningTypes | 报警类型，多个逗号分隔，空=全部类型 |  | false | string | string |
| └─ enabled | 是否启用：1-启用，0-停用，默认1 |  | false | integer(int32) | integer(int32) |
| └─ sortNo | 排序号，越小越先执行，默认0 |  | false | integer(int32) | integer(int32) |
| └─ remark | 备注 |  | false | string | string |
| └─ persons | 推送人员列表（含各人的项目/标段推送范围） |  | true | array | AlarmEscalationPersonDTO |
| │ └─ personId | 联系人ID |  | true | string | string |
| │ └─ personName | 联系人姓名 |  | true | string | string |
| │ └─ sourceType | 人员来源：worker=作业人员(PER_MAGE_WORKER), user=系统用户(DATAL_USER) |  | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListLong |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    0
  ]
}
```

[返回目录](<../目录.md#tag-超时未处置升级推送规则管理>)
