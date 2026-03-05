#!/usr/bin/env python3
"""CWM 전도자료 페이지 스크래핑 - 파일 링크 추출 및 다운로드"""

import requests
from bs4 import BeautifulSoup
import os
import re
from urllib.parse import urljoin, unquote
import json

BASE_URL = "http://cwmcenter.net/"
TARGET_URL = "http://cwmcenter.net/%ec%a0%84%eb%8f%84%ec%9e%90%eb%a3%8c/"

# 다운로드할 파일 확장자
DOWNLOADABLE_EXTENSIONS = ['.pdf', '.mp3', '.mp4', '.zip', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.gif']

def scrape_resources():
    """전도자료 페이지에서 모든 리소스 링크 추출"""
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    }
    
    print(f"스크래핑 중: {TARGET_URL}\n")
    
    response = requests.get(TARGET_URL, headers=headers, timeout=30)
    response.encoding = 'utf-8'
    
    if response.status_code != 200:
        print(f"오류: HTTP {response.status_code}")
        return
    
    soup = BeautifulSoup(response.text, 'html.parser')
    
    # 메인 콘텐츠 영역 찾기
    main_content = soup.find('main') or soup.find('article') or soup.find(class_=re.compile(r'content|main|entry'))
    if not main_content:
        main_content = soup.find('body')
    
    resources = {
        "page_url": TARGET_URL,
        "categories": {}
    }
    
    current_category = "기타"
    
    # 모든 링크 추출
    all_links = []
    
    for element in main_content.find_all(['h2', 'h3', 'h4', 'a', 'p']):
        if element.name in ['h2', 'h3', 'h4']:
            text = element.get_text(strip=True)
            if text and len(text) < 50:
                current_category = text
                if current_category not in resources["categories"]:
                    resources["categories"][current_category] = []
        
        elif element.name == 'a':
            href = element.get('href', '')
            text = element.get_text(strip=True)
            
            if href and not href.startswith('#') and not href.startswith('javascript'):
                full_url = urljoin(BASE_URL, href)
                
                # 파일 타입 판별
                file_type = "link"
                for ext in DOWNLOADABLE_EXTENSIONS:
                    if ext in href.lower():
                        file_type = ext.replace('.', '')
                        break
                
                if 'youtube' in href.lower() or 'youtu.be' in href.lower():
                    file_type = "youtube"
                
                resource = {
                    "title": text if text else unquote(href.split('/')[-1]),
                    "url": full_url,
                    "type": file_type,
                    "category": current_category
                }
                
                if current_category not in resources["categories"]:
                    resources["categories"][current_category] = []
                resources["categories"][current_category].append(resource)
                all_links.append(resource)
    
    return resources, all_links

def download_file(url, save_dir, filename=None):
    """파일 다운로드"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
        }
        response = requests.get(url, headers=headers, timeout=60, stream=True)
        
        if response.status_code == 200:
            if not filename:
                filename = unquote(url.split('/')[-1].split('?')[0])
            
            # 파일명 정리
            filename = re.sub(r'[<>:"/\\|?*]', '_', filename)
            
            filepath = os.path.join(save_dir, filename)
            
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            
            return True, filepath
        else:
            return False, f"HTTP {response.status_code}"
    except Exception as e:
        return False, str(e)

def main():
    print("=" * 60)
    print("CWM 전도자료 페이지 스크래핑")
    print("=" * 60)
    
    # 리소스 추출
    resources, all_links = scrape_resources()
    
    # 결과 출력
    print(f"\n총 {len(all_links)}개 리소스 발견\n")
    
    # 마크다운 문서 생성
    output = []
    output.append("# CWM 전도자료 리소스 목록\n")
    output.append(f"> 소스: {TARGET_URL}\n")
    output.append(f"> 추출일: 2026-01-04\n")
    output.append(f"> 총 리소스: {len(all_links)}개\n")
    output.append("---\n")
    
    # 카테고리별 정리
    for category, items in resources["categories"].items():
        if items:
            output.append(f"\n## {category}\n")
            output.append(f"| 제목 | 유형 | URL |")
            output.append(f"|------|------|-----|")
            
            for item in items:
                title = item['title'][:40] + "..." if len(item['title']) > 40 else item['title']
                output.append(f"| {title} | {item['type']} | [링크]({item['url']}) |")
    
    # 파일 유형별 요약
    output.append("\n---\n")
    output.append("\n## 📊 유형별 요약\n")
    
    type_counts = {}
    for item in all_links:
        t = item['type']
        type_counts[t] = type_counts.get(t, 0) + 1
    
    output.append("| 유형 | 개수 |")
    output.append("|------|------|")
    for t, count in sorted(type_counts.items(), key=lambda x: -x[1]):
        output.append(f"| {t} | {count} |")
    
    # 다운로드 가능 파일 목록
    output.append("\n---\n")
    output.append("\n## 📥 다운로드 가능 파일\n")
    
    downloadable = [item for item in all_links if item['type'] in ['pdf', 'mp3', 'mp4', 'zip', 'doc', 'jpg', 'png']]
    
    if downloadable:
        for item in downloadable:
            output.append(f"- [{item['title']}]({item['url']}) ({item['type']})")
    else:
        output.append("(직접 다운로드 가능한 파일 없음 - 페이지 내 임베드 형태)")
    
    # JSON으로도 저장
    output.append("\n---\n")
    output.append("\n## 🔗 전체 링크 (JSON)\n")
    output.append("```json")
    output.append(json.dumps(all_links, ensure_ascii=False, indent=2))
    output.append("```\n")
    
    # 파일 저장
    with open("05_resource_inventory.md", "w", encoding="utf-8") as f:
        f.write("\n".join(output))
    
    print("결과가 05_resource_inventory.md에 저장되었습니다.")
    
    # 다운로드 폴더 생성
    download_dir = "downloads"
    if not os.path.exists(download_dir):
        os.makedirs(download_dir)
    
    # 다운로드 가능한 파일 다운로드
    print(f"\n다운로드 가능 파일: {len(downloadable)}개")
    
    if downloadable:
        print("\n파일 다운로드 중...")
        for item in downloadable:
            print(f"  다운로드: {item['title'][:30]}...")
            success, result = download_file(item['url'], download_dir)
            if success:
                print(f"    ✓ 저장: {result}")
            else:
                print(f"    ✗ 실패: {result}")
    
    print("\n완료!")

if __name__ == "__main__":
    main()

