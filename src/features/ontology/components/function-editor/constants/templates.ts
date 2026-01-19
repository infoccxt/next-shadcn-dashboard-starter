export const READONLY_FUNCTION_TEMPLATE = `import { Integer, String } from "@osdk/functions";

/**
 * TODO: 描述函数的功能
 * @param input - 输入参数说明
 * @returns 返回值说明
 */
function myFunction(input: Integer): String {
  // TODO: 实现函数逻辑
  
  return "result";
}

export default myFunction;
`;

export const EDIT_FUNCTION_TEMPLATE = `import { Client } from "@osdk/client";
import { createEditBatch, Edits } from "@osdk/functions";
import { Integer } from "@osdk/functions";
// TODO: 从 @ontology/sdk 导入需要的对象类型
// import { YourObjectType } from "@ontology/sdk";

type OntologyEdit = Edits.Object<any>; // TODO: 替换 any

function myEditFunction(client: Client): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  
  // TODO: 实现编辑逻辑
  // batch.create("ObjectType", { /* properties */ });
  
  return batch.getEdits();
}

export default myEditFunction;
`;
