<template>
  <ul class="folder-tree">
    <li class="folder-item level-0 selected">
      <div class="folder-row">
        <span class="caret">▾</span>
        <span class="icon">📁</span>
        <span class="name">Root</span>
      </div>
      <ul>
        <li class="folder-item level-1">
          <div class="folder-row">
            <span class="caret">▾</span>
            <span class="icon">📁</span>
            <span class="name">Documents</span>
          </div>
          <ul>
            <li class="folder-item level-2">
              <div class="folder-row">
                <span class="caret empty"></span>
                <span class="icon">📁</span>
                <span class="name">Projects</span>
              </div>
            </li>
            <li class="folder-item level-2">
              <div class="folder-row">
                <span class="caret">▸</span>
                <span class="icon">📁</span>
                <span class="name">Reports</span>
              </div>
            </li>
          </ul>
        </li>
        <li class="folder-item level-1">
          <div class="folder-row">
            <span class="caret">▸</span>
            <span class="icon">📁</span>
            <span class="name">Pictures</span>
          </div>
        </li>
      </ul>
    </li>
  </ul>
</template>

<script setup lang="ts"></script>

<style scoped>
.folder-tree {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 13px;
}

.folder-item {
  margin: 0;
}

.folder-item ul {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

.folder-row {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border-radius: 4px;
  cursor: pointer;
}

.folder-row:hover {
  background: #e5e7eb;
}

.folder-item.selected .folder-row {
  background: #e5f0ff;
  color: #1d4ed8;
  font-weight: 600;
}

.level-0 .folder-row {
  padding-left: 4px;
}
.level-1 .folder-row {
  padding-left: 16px;
}
.level-2 .folder-row {
  padding-left: 28px;
}

.caret {
  width: 12px;
  font-size: 10px;
  text-align: center;
}

.caret.empty {
  visibility: hidden;
}

.icon {
  width: 16px;
}
</style>
