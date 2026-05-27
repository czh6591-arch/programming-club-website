/**
 * 工具模块 - 通用辅助函数
 */

/**
 * 从 URL 加载 JSON 数据
 * @param {string} url - JSON 文件 URL
 * @returns {Promise<any>}
 */
export async function loadJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error(`加载数据失败: ${url}`, err);
    return [];
  }
}

/**
 * 防抖函数
 * @param {Function} fn
 * @param {number} delay 毫秒
 */
export function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * 创建 DOM 元素
 * @param {string} tag
 * @param {Object} attrs
 * @param {string|HTMLElement[]} children
 */
export function createElement(tag, attrs = {}, children) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([key, val]) => {
    if (key === 'className') el.className = val;
    else if (key === 'innerHTML') el.innerHTML = val;
    else if (key === 'textContent') el.textContent = val;
    else el.setAttribute(key, val);
  });
  if (children) {
    if (typeof children === 'string') el.innerHTML = children;
    else if (Array.isArray(children)) {
      children.forEach(child => {
        if (typeof child === 'string') el.append(child);
        else el.appendChild(child);
      });
    }
  }
  return el;
}

/**
 * 格式化日期
 * @param {string} dateStr
 */
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
