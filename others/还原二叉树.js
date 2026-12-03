// 蚂蚁
// 根据中序遍历和后序遍历还原二叉树
// 后序的最后一个节点是根；中序里根的左边是左子树，右边是右子树

function buildTree(inorder, postorder) {
  const inorderMap = new Map();

  // 中序值 -> 下标，O(1) 定位根在中序中的位置
  inorder.forEach((val, idx) => {
      inorderMap.set(val, idx);
  });

  /**
   * 在两段遍历的闭区间上递归建树
   * inStart/inEnd: 当前子树在中序中的范围
   * postStart/postEnd: 当前子树在后序中的范围
   */
  function helper(inStart, inEnd, postStart, postEnd) {
      if (inStart > inEnd || postStart > postEnd) return null;

      // 后序区间的最后一个元素就是当前子树的根
      const rootValue = postorder[postEnd];
      const root = new TreeNode(rootValue);
      const rootIndex = inorderMap.get(rootValue);

      // 左子树节点个数 = 根在中序中的下标 - 中序左边界
      const leftSize = rootIndex - inStart;

      // 左子树：中序 [inStart, rootIndex - 1]，后序 [postStart, postStart + leftSize - 1]
      root.left = helper(inStart, rootIndex - 1, postStart, postStart + leftSize - 1);
      // 右子树：中序 [rootIndex + 1, inEnd]，后序 [postStart + leftSize, postEnd - 1]（去掉根）
      root.right = helper(rootIndex + 1, inEnd, postStart + leftSize, postEnd - 1);

      return root;
  }

  return helper(0, inorder.length - 1, 0, postorder.length - 1);
}

//test
/*
    3
   / \
  9  20
    /  \
   15   7
*/

const inorder = [9,3,15,20,7]; // 中序遍历
const postorder = [9,15,7,20,3]; // 后序遍历
console.log(buildTree(inorder, postorder));
