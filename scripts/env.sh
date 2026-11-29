# 在需要访问 GitHub 的终端里 source 这个文件：
#   source scripts/env.sh
# Clash / Mihomo 默认混合端口是 7890；若你改过端口，同步改下面三行。
export https_proxy=http://127.0.0.1:7890
export http_proxy=http://127.0.0.1:7890
export all_proxy=socks5://127.0.0.1:7890
