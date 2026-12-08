# 高风险工点管理-在建铁路高风险隧道段落列表

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/gfxsddlList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-在建高风险隧道列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| deptId | 对应项目组织ID（1.0的需自行通过算法将id转成2.0的项目组织ID） | body | false | string | string |
| grade | 对象项目组织grade（2.0grade） | body | false | string | string |
| type | 状态（正在通过、尚未通过、已通过） | body | false | string | string |
| monthTime | 查询时间（YYYY年MM月格式） | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHighRiskParagraphVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HighRiskParagraphVO |
| └─ id | 段落ID（到2.0后变成雪花，本地设计字段时建议用雪花或者varchar类型） | string | string |
| └─ projectid | 项目ID（与基础平台项目ID不一致） | string | string |
| └─ projectname | 项目名称 | string | string |
| └─ projecttype | 铁路类型 | string | string |
| └─ projectcode | 项目序号 | string | string |
| └─ tunnelid | 隧道ID | string | string |
| └─ tunnelname | 隧道名称 | string | string |
| └─ tunnelSize | 隧道长度（米） | string | string |
| └─ sjfxdj | 隧道设计风险等级 | string | string |
| └─ tunnelcode | 隧道序号 | string | string |
| └─ zdfzkd | 隧道类型（正洞/辅助坑道） | string | string |
| └─ dlxuhao | 段落序号 | string | string |
| └─ qdlc | 段落起点里程 | string | string |
| └─ zdlc | 段落终点里程 | string | string |
| └─ paragraphLength | 段落长度（米，计算字段） | number(double) | number(double) |
| └─ fxdj | 段落风险等级 | string | string |
| └─ fxsj | 风险事件 | string | string |
| └─ fkcs | 防控措施（多个用逗号分隔） | string | string |
| └─ remark | 备注 | string | string |
| └─ sgstarttime | 开始施工时间 | string | string |
| └─ sgendtime | 结束施工时间 | string | string |
| └─ sgstatus | 段落状态 | string | string |
| └─ xcfxsj | 现场风险事件 | string | string |
| └─ xcfkcs | 现场防控措施（多个用逗号分隔） | string | string |
| └─ xcsfyc | 是否异常：是/否 | string | string |
| └─ jsname | 建设单位名称 | string | string |
| └─ sgname | 施工单位名称 | string | string |
| └─ jlname | 监理单位名称 | string | string |
| └─ sjname | 设计单位名称 | string | string |
| └─ ggzxdkbm | 工管中心盯控部门 | string | string |
| └─ sf1 | 工管中心项目组织ID | string | string |
| └─ sf2 | 工管中心盯控部门ID | string | string |
| └─ sf3 | 建设单位项目组织ID | string | string |
| └─ sf4 | 对应指挥部/分公司项目组织ID | string | string |
| └─ baseBuildId | 基础平台构造物ID | string | string |
| └─ baseProjectId | 基础平台项目ID | string | string |
| └─ updateTime | 接口原始更新时间 | string | string |
| └─ createTime | 接口原始创建时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 段落ID（到2.0后变成雪花，本地设计字段时建议用雪花或者varchar类型）
      "projectid": "", // 项目ID（与基础平台项目ID不一致）
      "projectname": "", // 项目名称
      "projecttype": "", // 铁路类型
      "projectcode": "", // 项目序号
      "tunnelid": "", // 隧道ID
      "tunnelname": "", // 隧道名称
      "tunnelSize": "", // 隧道长度（米）
      "sjfxdj": "", // 隧道设计风险等级
      "tunnelcode": "", // 隧道序号
      "zdfzkd": "", // 隧道类型（正洞/辅助坑道）
      "dlxuhao": "", // 段落序号
      "qdlc": "", // 段落起点里程
      "zdlc": "", // 段落终点里程
      "paragraphLength": 0, // 段落长度（米，计算字段）
      "fxdj": "", // 段落风险等级
      "fxsj": "", // 风险事件
      "fkcs": "", // 防控措施（多个用逗号分隔）
      "remark": "", // 备注
      "sgstarttime": "", // 开始施工时间
      "sgendtime": "", // 结束施工时间
      "sgstatus": "", // 段落状态
      "xcfxsj": "", // 现场风险事件
      "xcfkcs": "", // 现场防控措施（多个用逗号分隔）
      "xcsfyc": "", // 是否异常：是/否
      "jsname": "", // 建设单位名称
      "sgname": "", // 施工单位名称
      "jlname": "", // 监理单位名称
      "sjname": "", // 设计单位名称
      "ggzxdkbm": "", // 工管中心盯控部门
      "sf1": "", // 工管中心项目组织ID
      "sf2": "", // 工管中心盯控部门ID
      "sf3": "", // 建设单位项目组织ID
      "sf4": "", // 对应指挥部/分公司项目组织ID
      "baseBuildId": "", // 基础平台构造物ID
      "baseProjectId": "", // 基础平台项目ID
      "updateTime": "", // 接口原始更新时间
      "createTime": "" // 接口原始创建时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-高风险工点管理>)
